import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

import type { Prisma } from "@/generated/prisma/client";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import type {
  ComparisonContext,
  ComparisonScope,
} from "@/features/compare/types/comparison-main-type";

const contexts = new Set<ComparisonContext>([
  "CTX-SEASON",
  "CTX-LEAGUE-SEASON",
  "CTX-COMPETITION-SEASON",
  "CTX-LEAGUE-CAREER",
  "CTX-COMPETITION-CAREER",
  "CTX-OVERALL-CAREER",
]);

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const body: unknown = await request.json().catch(() => null);
  if (!isComparisonInput(body)) {
    return NextResponse.json({ error: "Invalid comparison." }, { status: 400 });
  }

  const scopeA = normalizeScope(body.scopeA);
  const scopeB = normalizeScope(body.scopeB);
  const playerScopes = [
    `${body.playerA}:${JSON.stringify(scopeA)}`,
    `${body.playerB}:${JSON.stringify(scopeB)}`,
  ].sort();
  const stableKey = JSON.stringify([
    session.user.id,
    body.context,
    playerScopes,
  ]);
  const id = `saved_${createHash("sha256").update(stableKey).digest("hex").slice(0, 40)}`;

  try {
    const result = await prisma.$transaction(async (tx) => {
      const saved = await tx.savedComparison.createMany({
        data: [{
          id,
          userId: session.user.id,
          context: body.context,
          playerAId: body.playerA,
          playerBId: body.playerB,
          scopeA: scopeA as Prisma.InputJsonValue,
          scopeB: scopeB as Prisma.InputJsonValue,
        }],
        skipDuplicates: true,
      });

      await tx.comparisonAnalytics.upsert({
        where: { comparisonId: id },
        create: {
          comparisonId: id,
          searchCount: saved.count,
          viewCount: 1,
        },
        update: {
          searchCount: { increment: saved.count },
          viewCount: { increment: 1 },
        },
      });

      return tx.savedComparison.findUniqueOrThrow({
        where: { id },
        select: { id: true },
      });
    });

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Could not save this comparison." },
      { status: 400 },
    );
  }
}

function isComparisonInput(
  value: unknown,
): value is {
  playerA: string;
  playerB: string;
  context: ComparisonContext;
  scopeA: ComparisonScope;
  scopeB: ComparisonScope;
} {
  if (!value || typeof value !== "object") return false;
  const input = value as Record<string, unknown>;
  return (
    typeof input.playerA === "string" &&
    input.playerA.length > 0 &&
    typeof input.playerB === "string" &&
    input.playerB.length > 0 &&
    typeof input.context === "string" &&
    contexts.has(input.context as ComparisonContext) &&
    isScope(input.scopeA) &&
    isScope(input.scopeB)
  );
}

function isScope(value: unknown): value is ComparisonScope {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const scope = value as Record<string, unknown>;
  return ["seasonId", "leagueId", "competitionId"].every(
    (key) => scope[key] === undefined || typeof scope[key] === "string",
  );
}

function normalizeScope(scope: ComparisonScope): ComparisonScope {
  return {
    ...(scope.seasonId ? { seasonId: scope.seasonId } : {}),
    ...(scope.leagueId ? { leagueId: scope.leagueId } : {}),
    ...(scope.competitionId ? { competitionId: scope.competitionId } : {}),
  };
}

import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function POST(
  _request: Request,
  context: { params: Promise<{ comparisonId: string }> },
) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const { comparisonId } = await context.params;
  const [precomputed, saved] = await Promise.all([
    prisma.precomputeComparison.findUnique({
      where: { id: comparisonId },
      select: { id: true },
    }),
    prisma.savedComparison.findUnique({
      where: { id: comparisonId },
      select: { id: true },
    }),
  ]);

  if (!precomputed && !saved) {
    return NextResponse.json({ error: "Comparison not found." }, { status: 404 });
  }

  const analytics = await prisma.comparisonAnalytics.upsert({
    where: { comparisonId },
    create: { comparisonId, viewCount: 1 },
    update: { viewCount: { increment: 1 } },
    select: { comparisonId: true, searchCount: true, viewCount: true },
  });

  return NextResponse.json({
    id: analytics.comparisonId,
    searchCount: analytics.searchCount,
    viewCount: analytics.viewCount,
  });
}

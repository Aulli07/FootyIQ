import type { Prisma } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import { buildIndexedComparisons } from "./create-index-comps";

const batchSize = 500;

export async function buildCompData() {
  const { plainComparisons, themeIndexedComparisons } =
    await buildIndexedComparisons();

  const themeIdsByComparisonId = new Map<string, string[]>();
  for (const [themeId, comparisonIds] of Object.entries(
    themeIndexedComparisons,
  )) {
    for (const comparisonId of comparisonIds) {
      const themeIds = themeIdsByComparisonId.get(comparisonId) ?? [];
      themeIds.push(themeId);
      themeIdsByComparisonId.set(comparisonId, themeIds);
    }
  }

  const rows: Prisma.PrecomputeComparisonCreateManyInput[] = Object.values(
    plainComparisons,
  ).map((comparison) => ({
    id: comparison.id,
    context: comparison.context,
    playerAId: comparison.playerA,
    playerBId: comparison.playerB,
    scopeA: comparison.scopeA as Prisma.InputJsonValue,
    scopeB: comparison.scopeB as Prisma.InputJsonValue,
    themeIds: themeIdsByComparisonId.get(comparison.id) ?? [],
  }));

  await prisma.$transaction(async (tx) => {
    await tx.precomputeComparison.deleteMany();

    for (let index = 0; index < rows.length; index += batchSize) {
      const batch = rows.slice(index, index + batchSize);
      await tx.precomputeComparison.createMany({ data: batch });
    }
  });

  console.log(`Precomputed comparisons: saved ${rows.length} rows to database.`);
}

async function main() {
  try {
    await buildCompData();
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error("Comparison data build failed:", error);
  process.exitCode = 1;
});

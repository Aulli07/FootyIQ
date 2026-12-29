import { cache } from "react";

import prisma from "@/lib/prisma";
import type {
  ComparisonContext,
  ComparisonScope,
  ComparisonType,
} from "@/features/compare/types/comparison-main-type";

export type PrecomputedComparisonStore = {
  comparisons: Record<string, ComparisonType>;
  savedComparisons: Record<string, ComparisonType>;
  themeIndexedComparisons: Record<string, string[]>;
};

export const getPrecomputedComparisonStore = cache(
  async (userId?: string): Promise<PrecomputedComparisonStore> => {
    const [precomputedRows, allSavedRows] = await Promise.all([
      prisma.precomputeComparison.findMany({ orderBy: { id: "asc" } }),
      prisma.savedComparison.findMany({
        orderBy: { createdAt: "desc" },
      }),
    ]);
    const userSavedIds = new Set(
      allSavedRows
        .filter((row) => row.userId === userId)
        .map((row) => row.id),
    );

    const comparisons: Record<string, ComparisonType> = {};
    const savedComparisons: Record<string, ComparisonType> = {};
    const themeIndexedComparisons: Record<string, string[]> = {};

    for (const row of precomputedRows) {
      const comparison: ComparisonType = {
        id: row.id,
        context: row.context as ComparisonContext,
        playerA: row.playerAId,
        playerB: row.playerBId,
        scopeA: (row.scopeA ?? {}) as ComparisonScope,
        scopeB: (row.scopeB ?? {}) as ComparisonScope,
      };
      comparisons[row.id] = comparison;

      for (const themeId of row.themeIds) {
        const list = themeIndexedComparisons[themeId] ?? [];
        list.push(row.id);
        themeIndexedComparisons[themeId] = list;
      }
    }

    for (const row of allSavedRows) {
      const comparison: ComparisonType = {
        id: row.id,
        context: row.context as ComparisonContext,
        playerA: row.playerAId,
        playerB: row.playerBId,
        scopeA: (row.scopeA ?? {}) as ComparisonScope,
        scopeB: (row.scopeB ?? {}) as ComparisonScope,
      };
      comparisons[row.id] = comparison;
      if (userSavedIds.has(row.id)) savedComparisons[row.id] = comparison;
    }

    return { comparisons, savedComparisons, themeIndexedComparisons };
  },
);


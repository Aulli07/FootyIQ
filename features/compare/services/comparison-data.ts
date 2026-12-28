import { cache } from "react";

import prisma from "@/lib/prisma";
import type {
  ComparisonContext,
  ComparisonScope,
  ComparisonType,
} from "@/features/compare/types/comparison-main-type";

export type PrecomputedComparisonStore = {
  comparisons: Record<string, ComparisonType>;
  themeIndexedComparisons: Record<string, string[]>;
};

export const getPrecomputedComparisonStore = cache(
  async (): Promise<PrecomputedComparisonStore> => {
    const rows = await prisma.precomputeComparison.findMany({
      orderBy: { id: "asc" },
    });

    const comparisons: Record<string, ComparisonType> = {};
    const themeIndexedComparisons: Record<string, string[]> = {};

    for (const row of rows) {
      comparisons[row.id] = {
        id: row.id,
        context: row.context as ComparisonContext,
        playerA: row.playerAId,
        playerB: row.playerBId,
        scopeA: (row.scopeA ?? {}) as ComparisonScope,
        scopeB: (row.scopeB ?? {}) as ComparisonScope,
      };

      for (const themeId of row.themeIds) {
        const list = themeIndexedComparisons[themeId] ?? [];
        list.push(row.id);
        themeIndexedComparisons[themeId] = list;
      }
    }

    return { comparisons, themeIndexedComparisons };
  },
);


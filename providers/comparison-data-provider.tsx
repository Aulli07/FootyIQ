"use client";

import { initializeComparisonStore } from "@/features/compare/engine/comparison-store";
import { initializeThemeMatchups } from "@/features/compare/selectors/get-theme-matchups";
import type { PrecomputedComparisonStore } from "@/features/compare/services/comparison-data";

export function ComparisonDataProvider({
  initialData,
  children,
}: {
  initialData: PrecomputedComparisonStore;
  children: React.ReactNode;
}) {
  initializeComparisonStore(
    initialData.comparisons,
    initialData.savedComparisons,
  );
  initializeThemeMatchups(initialData.themeIndexedComparisons);
  return children;
}


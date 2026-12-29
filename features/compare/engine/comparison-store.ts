import { ComparisonType } from "../types/comparison-main-type";

let precomputedComparisonStore: Record<string, ComparisonType> = {};
let savedComparisonStore: Record<string, ComparisonType> = {};

export function initializeComparisonStore(
  comparisons: Record<string, ComparisonType>,
  savedComparisons: Record<string, ComparisonType>,
) {
  if (
    precomputedComparisonStore === comparisons &&
    savedComparisonStore === savedComparisons
  ) {
    return;
  }

  precomputedComparisonStore = comparisons;
  savedComparisonStore = savedComparisons;
}

export function buildHydratedComparisonStore(): Record<string, ComparisonType> {
  return precomputedComparisonStore;
}

export function getSavedComparisonStore(): Record<string, ComparisonType> {
  return savedComparisonStore;
}

export function addSavedComparisonToStore(comparison: ComparisonType) {
  precomputedComparisonStore = {
    ...precomputedComparisonStore,
    [comparison.id]: comparison,
  };
  savedComparisonStore = {
    ...savedComparisonStore,
    [comparison.id]: comparison,
  };
}

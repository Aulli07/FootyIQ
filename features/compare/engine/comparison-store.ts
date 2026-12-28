import { getStoredComparisons } from "../services/comparison-storage";
import { ComparisonType } from "../types/comparison-main-type";

let precomputedComparisonStore: Record<string, ComparisonType> = {};

export function initializeComparisonStore(
  comparisons: Record<string, ComparisonType>,
) {
  if (precomputedComparisonStore === comparisons) {
    return;
  }

  precomputedComparisonStore = comparisons;
}

export function buildHydratedComparisonStore(): Record<string, ComparisonType> {
  return { ...precomputedComparisonStore, ...getStoredComparisons() };
}

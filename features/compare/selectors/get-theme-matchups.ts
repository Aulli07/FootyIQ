let themedComparisons: Record<string, string[]> = {};

export function initializeThemeMatchups(
  themeIndexedComparisons: Record<string, string[]>,
) {
  if (themedComparisons === themeIndexedComparisons) {
    return;
  }

  themedComparisons = themeIndexedComparisons;
}

export function getThemeMatchups(themeId: string): string[] {
  return themedComparisons[themeId] ?? [];
}
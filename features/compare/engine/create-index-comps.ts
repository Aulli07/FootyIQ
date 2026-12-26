import { ComparisonThemeType } from "../types/comparison-theme-type";
import { SYSTEM_COMPARISON_THEMES } from "../types/comparison-themes";
import { filterBaseComparisons } from "./filter-base-comps";
import { generateAllBaseComparisons } from "./generate-base-comps";
import { ComparisonType, ComparisonScope } from "../types/comparison-main-type";
import { createCompEngineData } from "../data/comp-engine-data";
import { getFootballDataStore } from "@/features/players/services/football-data";
import type { CompEngineData } from "../data/comp-engine-data";
import type { FootballDataStore } from "@/shared/types/stats-schema";


export function buildIndexedComparisonsForPlayers(
  hydratedComparisons: ComparisonType[],
) {
  const playerIndexedComparisons: Record<string, string[]> = {};

  hydratedComparisons.forEach((cmp) => {
    if (!playerIndexedComparisons[cmp.playerA]) {
      playerIndexedComparisons[cmp.playerA] = [];
    }
    playerIndexedComparisons[cmp.playerA].push(cmp.id);

    if (!playerIndexedComparisons[cmp.playerB]) {
      playerIndexedComparisons[cmp.playerB] = [];
    }
    playerIndexedComparisons[cmp.playerB].push(cmp.id);
  });

  return playerIndexedComparisons;
}

export function buildThemeIndexedComparisons(
  baseComparisons: ComparisonType[],
  engineData: CompEngineData,
) {
  const themeIndexedComparisons: Record<string, string[]> = {};
  for (const theme of SYSTEM_COMPARISON_THEMES) {
    themeIndexedComparisons[theme.id] = baseComparisons
      .filter(
        (cmp) =>
          cmp.context === theme.context &&
          matchesTheme(cmp, theme, engineData),
      )
      .map((cmp) => cmp.id);
  }

  return themeIndexedComparisons;
}




function matchesTheme(
  cmp: ComparisonType,
  theme: ComparisonThemeType,
  engineData: CompEngineData,
) {
  const { positions, leagueIds, competitionIds, seasonId, nationalities } =
    theme.filters;

  if (seasonId && seasonId.length) {
    if (
      !cmp.scopeA.seasonId ||
      !cmp.scopeB.seasonId ||
      !seasonId.includes(cmp.scopeA.seasonId) ||
      !seasonId.includes(cmp.scopeB.seasonId)
    )
      return false;
  }

  if (
    (leagueIds && leagueIds.length) ||
    (competitionIds && competitionIds.length)
  ) {
    const scopeAId = getScopeIdForContext(theme.context, cmp.scopeA);
    const scopeBId = getScopeIdForContext(theme.context, cmp.scopeB);
    const relevantIds = leagueIds ?? competitionIds;
    if (
      !scopeAId ||
      !scopeBId ||
      !relevantIds?.includes(scopeAId) ||
      !relevantIds?.includes(scopeBId)
    )
      return false;
  }

  if (positions || nationalities) {
    const idForPlayerA = engineData.playersById.get(cmp.playerA);
    const idForPlayerB = engineData.playersById.get(cmp.playerB);

    if (!idForPlayerA || !idForPlayerB) return false;

    if (
      positions &&
      (!idForPlayerA.primaryPosition ||
        !positions.includes(idForPlayerA.primaryPosition) ||
        !idForPlayerB.primaryPosition ||
        !positions.includes(idForPlayerB.primaryPosition))
    )
      return false;
    if (
      nationalities &&
      (!idForPlayerA.nationality ||
        !nationalities.includes(idForPlayerA.nationality) ||
        !idForPlayerB.nationality ||
        !nationalities.includes(idForPlayerB.nationality))
    )
      return false;
  }

  return true;
}

function getScopeIdForContext(context: string, scope: ComparisonScope) {
  switch (context) {
    case "CTX-LEAGUE-SEASON":
    case "CTX-LEAGUE-CAREER":
      return scope.leagueId;

    case "CTX-COMPETITION-SEASON":
    case "CTX-COMPETITION-CAREER":
      return scope.competitionId;

    case "CTX-SEASON":
    case "CTX-OVERALL-CAREER":
      return undefined;

    default:
      return undefined;
  }
}

export function buildComparisons(
  store: FootballDataStore,
  engineData: CompEngineData,
) {
  const baseComparisons = generateAllBaseComparisons(store.stats);
  const qualityComparisons = filterBaseComparisons(
    baseComparisons,
    engineData,
  );

  const indexedComparisons: Record<string, ComparisonType> = {};
  qualityComparisons.forEach((cmp) => {
    indexedComparisons[cmp.id] = cmp;
  });

  return indexedComparisons;
}

export async function buildIndexedComparisons() {
  const store = await getFootballDataStore();
  const engineData = createCompEngineData(store);
  const plainComparisons = buildComparisons(store, engineData);
  const hydratedComparisons = Object.values(plainComparisons).flat();

  const themeIndexedComparisons =
    buildThemeIndexedComparisons(hydratedComparisons, engineData);
  const playerIndexedComparisons =
    buildIndexedComparisonsForPlayers(hydratedComparisons);

  return {
    plainComparisons,
    themeIndexedComparisons,
    playerIndexedComparisons,
  };
}

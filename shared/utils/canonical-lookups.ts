/* In-memory lookup helpers hydrated with the database store by CanonicalDataProvider. */

import type {
  FootballDataStore,
  Player,
  Season,
  SeasonCompetitionGroup
} from "@/shared/types/stats-schema";
import {
  PlayerCareerStats,
  PlayerSeasonStats,
} from "@/shared/types/stats-schema";
import { normalizeLabel } from "@/shared/utils/identity";
import type { Club, Competition } from "@/shared/types/stats-schema";

const EMPTY_STORE: FootballDataStore = {
  players: [],
  clubs: [],
  competitions: [],
  seasons: [],
  stats: [],
};

let currentStore = EMPTY_STORE;

export let canonicalPlayers = EMPTY_STORE.players;
export let canonicalClubs = EMPTY_STORE.clubs;
export let canonicalCompetitions = EMPTY_STORE.competitions;
export let canonicalSeasons = EMPTY_STORE.seasons;
export let canonicalPlayerSeasonStats = EMPTY_STORE.stats;
export let competitionIdToNameMap: Record<string, string> = {};

let canonicalPlayersById = new Map<string, Player>();
let canonicalPlayerIdsByName = new Map<string, string>();
let canonicalClubsById = new Map<string, Club>();
let canonicalCompetitionsById = new Map<string, Competition>();
let canonicalSeasonsById = new Map<string, Season>();
let canonicalPlayerSeasonStatsByPlayerId = new Map<
  string,
  PlayerSeasonStats[]
>();

export function initializeCanonicalDataStore(store: FootballDataStore) {
  if (currentStore === store) {
    return;
  }

  currentStore = store;
  canonicalPlayers = store.players;
  canonicalClubs = store.clubs;
  canonicalCompetitions = store.competitions;
  canonicalSeasons = store.seasons;
  canonicalPlayerSeasonStats = store.stats;
  canonicalPlayersById = new Map(
    store.players.map((player) => [player.id, player]),
  );
  canonicalPlayerIdsByName = new Map(
    store.players.map((player) => [
      normalizeLabel(player.fullName),
      player.id,
    ]),
  );
  canonicalClubsById = new Map(
    store.clubs.map((club) => [club.id, club]),
  );
  canonicalCompetitionsById = new Map(
    store.competitions.map((competition) => [competition.id, competition]),
  );
  canonicalSeasonsById = new Map(
    store.seasons.map((season) => [season.id, season]),
  );

  const statsByPlayerId = new Map<string, PlayerSeasonStats[]>();
  for (const row of store.stats) {
    const rows = statsByPlayerId.get(row.playerId) ?? [];
    rows.push(row);
    statsByPlayerId.set(row.playerId, rows);
  }
  canonicalPlayerSeasonStatsByPlayerId = statsByPlayerId;

  competitionIdToNameMap = Object.fromEntries(
    store.competitions.map((competition) => [
      competition.id.toLowerCase(),
      competition.name,
    ]),
  );
}


export function formatClubDisplayName(clubName: string): string {
  const clubDisplayNameOverrides: Record<string, string> = {
    "manchester city": "Man City",
    "manchester united": "Man United",
    "paris saint-germain": "PSG",
  };

  const normalizedName = clubName.trim();
  const lookupKey = normalizedName.toLowerCase();

  return clubDisplayNameOverrides[lookupKey] ?? normalizedName;
}


export function formatCompetitionIdToName(competitionId: string): string {
  const normalizedId = competitionId.trim().toLowerCase();

  if (competitionIdToNameMap[normalizedId]) {
    return competitionIdToNameMap[normalizedId];
  }

  return normalizedId
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}


export function formatSeasonContextValue(value: string): string {
  const trimmedValue = value.trim();
  if (!trimmedValue) {
    return "SEASON";
  }

  const parts = trimmedValue.split(/\s+/);
  if (parts.length === 1) {
    return trimmedValue.toUpperCase();
  }

  const [competitionId, ...seasonParts] = parts;
  const seasonLabel = seasonParts.join("");

  return `${(competitionId.toUpperCase())} ${seasonLabel}`;
}


export function getCanonicalPlayerSeasonCompetitionOptions(
  playerId: string,
): SeasonCompetitionGroup[] {
  const groupedBySeason = new Map<string, Set<string>>();

  for (const row of getCanonicalPlayerSeasonStats(playerId)) {
    const existingCompetitions = groupedBySeason.get(row.seasonId) ?? new Set();
    existingCompetitions.add(row.competitionId);
    groupedBySeason.set(row.seasonId, existingCompetitions);
  }

  return Array.from(groupedBySeason.entries())
    .map(([seasonId, competitionIds]) => ({
      seasonId,
      seasonLabel: getCanonicalSeasonById(seasonId)?.label ?? seasonId,
      competitions: Array.from(competitionIds)
        .map((competitionId) => ({
          competitionId,
          competitionLabel: formatCompetitionIdToName(competitionId),
        }))
        .sort((left, right) =>
          left.competitionLabel.localeCompare(right.competitionLabel),
        ),
    }))
    .sort((left, right) => {
      const leftSeason = getCanonicalSeasonById(left.seasonId);
      const rightSeason = getCanonicalSeasonById(right.seasonId);

      return (rightSeason?.startYear ?? 0) - (leftSeason?.startYear ?? 0);
    });
}



export function getCanonicalPlayersByIds(playerIds: string[]): Player[] {
  return playerIds
    .map((playerId) => canonicalPlayersById.get(playerId))
    .filter((player): player is Player => player !== undefined);
}

/* To get the specific player from the canonical store */
export function getCanonicalPlayerById(playerId: string) {
  return canonicalPlayersById.get(playerId) ?? null;
}

export function getCanonicalPlayerIdByName(playerName: string) {
  return canonicalPlayerIdsByName.get(normalizeLabel(playerName)) ?? null;
}

/* To get the specific club from the canonical store */
export function getCanonicalClubById(clubId: string) {
  return canonicalClubsById.get(clubId) ?? null;
}

export function getCanonicalClubDisplayNameById(clubId: string) {
  const club = canonicalClubsById.get(clubId);

  return club ? formatClubDisplayName(club.name) : "-";
}

/* To get the specific competition from the canonical store e.g UCL */
export function getCanonicalCompetitionById(competitionId: string) {
  return canonicalCompetitionsById.get(competitionId) ?? null;
}

/* To get the specific season from the canonical store e.g 23/24 */
export function getCanonicalSeasonById(seasonId: string) {
  return canonicalSeasonsById.get(seasonId) ?? null;
}

/* To get the specific player season stats from the canonical store */
export function getCanonicalPlayerSeasonStats(playerId: string) {
  return canonicalPlayerSeasonStatsByPlayerId.get(playerId) ?? [];
}

/* To get the specific player season stats for a given season label from the canonical store e.g Haaland 23/24*/
export function getCanonicalPlayerSeasonStatsBySeasonLabel(
  playerId: string,
  seasonLabel: string,
) {
  const season = canonicalSeasons.find(
    (entry: Season) => entry.label === seasonLabel,
  );

  if (!season) {
    return [];
  }

  return canonicalPlayerSeasonStats.filter(
    (row) => row.playerId === playerId && row.seasonId === season.id,
  );
}

/* To get the specific player season stats for a given season label and competition id from the canonical store e.g Haaland 23/24 UCL*/
export function getCanonicalPlayerStatsBySeasonLabelAndCompetitionId(
  playerId: string,
  seasonLabel: string,
  competitionId: string,
) {
  const playerSeasonRows = getCanonicalPlayerSeasonStatsBySeasonLabel(
    playerId,
    seasonLabel,
  );

  return playerSeasonRows.filter((row) => row.competitionId === competitionId);
}

/* To get the specific player career stats from the canonical store */
export function getCanonicalPlayerCareerStats(playerId: string) {
  return canonicalPlayerSeasonStatsByPlayerId.get(playerId) ?? null;
}

/* To get the unique competition ids for a given player from the canonical store */
export function getCanonicalPlayerCompetitionIds(playerId: string) {
  return Array.from(
    new Set(
      getCanonicalPlayerSeasonStats(playerId).map((row) => row.competitionId),
    ),
  );
}

/* To get the unique season labels for a given player from the canonical store */
export function getCanonicalPlayerSeasonLabels(playerId: string) {
  return Array.from(
    new Set(getCanonicalPlayerSeasonStats(playerId).map((row) => row.seasonId)),
  )
    .map((seasonId) => getCanonicalSeasonById(seasonId)?.label ?? seasonId)
    .filter(Boolean);
}

/* To get the unique season + competition labels for a given player from the canonical store */
export function getCanonicalPlayerSeasonAndCompetitionLabels(playerId: string) {
  return Array.from(
    new Set(
      getCanonicalPlayerSeasonStats(playerId).map(
        (row) =>
          row.competitionId + " " + getCanonicalSeasonById(row.seasonId)?.label,
      ),
    ),
  );
}

export function getCareer(playerId: string) {
  return getCanonicalPlayerCareerStats(playerId) as PlayerCareerStats | null;
}

export function getPlayerCompetitionIds(playerId: string) {
  return getCanonicalPlayerCompetitionIds(playerId);
}

export function getCareerRating(career?: PlayerCareerStats | null) {
  return career?.averageRating ?? 0;
}

export function getPlayerCompetitions(playerId: string): PlayerSeasonStats[] {
  return getCanonicalPlayerSeasonStats(playerId);
}

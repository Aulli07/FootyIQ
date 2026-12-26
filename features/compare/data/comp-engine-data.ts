import type {
  FootballDataStore,
  Player,
  PlayerSeasonStats,
} from "@/shared/types/stats-schema";
import type { ComparisonContext } from "../types/comparison-main-type";

export const MULTIPLIER: { spl: number; epl: number; cl: number } = {
  spl: 1.1,
  epl: 1.8,
  cl: 2.5,
};

export const MIN_MINUTES_BY_CONTEXT: Record<ComparisonContext, number> = {
  "CTX-SEASON": 450,
  "CTX-LEAGUE-SEASON": 450,
  "CTX-COMPETITION-SEASON": 180,
  "CTX-LEAGUE-CAREER": 900,
  "CTX-COMPETITION-CAREER": 360,
  "CTX-OVERALL-CAREER": 900,
};

export const POSITION_TIER: Record<string, string> = {
  Forward: "attack",
  Attacker: "attack",
  Midfielder: "midfield",
  Defender: "defender",
  Goalkeeper: "goalkeeper",
};

export const QUALITY_WEIGHTS = {
  notabilityPercentile: 0.3,
  minNotablePerStat: 1,
  targetTotal: 30,
  minGroup: 5,
};

export const COMPARISONS_PER_CONTEXT: Record<ComparisonContext, number> = {
  "CTX-SEASON": 10,
  "CTX-LEAGUE-SEASON": 10,
  "CTX-COMPETITION-SEASON": 10,
  "CTX-LEAGUE-CAREER": 10,
  "CTX-COMPETITION-CAREER": 10,
  "CTX-OVERALL-CAREER": 10,
};

export interface CompEngineData {
  canonicalPlayers: Player[];
  canonicalStats: PlayerSeasonStats[];
  playersById: Map<string, Player>;
  clubSeasonHistoryByPlayerId: Map<string, Set<string>>;
}

export function createCompEngineData(
  store: FootballDataStore,
): CompEngineData {
  const clubSeasonHistoryByPlayerId = new Map<string, Set<string>>();

  for (const stat of store.stats) {
    const history =
      clubSeasonHistoryByPlayerId.get(stat.playerId) ?? new Set<string>();
    history.add(`${stat.clubId}::${stat.seasonId}`);
    clubSeasonHistoryByPlayerId.set(stat.playerId, history);
  }

  return {
    canonicalPlayers: store.players,
    canonicalStats: store.stats,
    playersById: new Map(store.players.map((player) => [player.id, player])),
    clubSeasonHistoryByPlayerId,
  };
}

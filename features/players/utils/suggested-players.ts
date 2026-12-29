import { aggregateStats } from "@/features/compare/utils/aggregate-stat";
import {
  canonicalPlayers,
  getCanonicalPlayerSeasonStats,
} from "@/shared/utils/canonical-lookups";

export function getSuggestedPlayers() {
  const suggestedPlayers = canonicalPlayers
    .filter((player) => {
      const stats = getCanonicalPlayerSeasonStats(player.id);
      if (stats.length === 0) return false;
      const aggStats = aggregateStats(stats);
      const avgRating = Number(aggStats.rating.toFixed(2));
      return avgRating > 1.0;
    })
    .map((player) => player.id);

  return suggestedPlayers;
}

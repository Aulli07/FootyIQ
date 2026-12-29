import type { PlayerAggregateStats } from "@/shared/types/stats-schema";

export type ComparisonImageStatKey =
  | keyof PlayerAggregateStats
  | "footyRating";

export type compStatRecord = Record<ComparisonImageStatKey, number[]>;

export type compStatKeys = [ComparisonImageStatKey, number[]];

export type CompStatsForImageCardType = Partial<compStatRecord>;

export type ComparisonImageCardProps = {
  comparisonId?: string;
  compStats: CompStatsForImageCardType | undefined;
};

import type { PlayerAggregateStats } from "@/shared/types/stats-schema";

export type ComparisonStatKey = keyof PlayerAggregateStats;

export type ComparisonStatOption = {
  key: ComparisonStatKey;
  label: string;
};

const comparisonStatLabelMap: Record<ComparisonStatKey, string> = {
  appearances: "Appearances",
  minutes: "Minutes",
  goals: "Goals",
  assists: "Assists",
  saves: "Saves",
  conceded: "Goals Conceded",
  shots: "Total Shots",
  shotsOnTarget: "Shots on Target",
  passes: "Passes",
  keyPasses: "Key Passes",
  dribbles: "Dribbles",
  dribblesCompleted: "Dribbles Completed",
  interceptions: "Interceptions",
  tackles: "Tackles",
  blocks: "Blocks",
  duels: "Duels",
  duelsWon: "Duels Won",
  yellowCards: "Yellow Cards",
  yellowToRedCards: "Yellow to Red Cards",
  redCards: "Red Cards",
  rating: "Footy IQ Rating",
};

export const comparisonStatOptions: ComparisonStatOption[] = Object.entries(
  comparisonStatLabelMap,
).map(([key, label]) => ({
  key: key as ComparisonStatKey,
  label,
}));

export function getComparisonStatLabel(statKey: ComparisonStatKey) {
  return comparisonStatLabelMap[statKey];
}

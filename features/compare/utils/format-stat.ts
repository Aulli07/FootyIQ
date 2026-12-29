import type { ComparisonImageStatKey } from "@/features/compare/types/comp-image-type";

export const statLabelMap: Partial<Record<ComparisonImageStatKey, string>> = {
  rating: "Footy Rating",
  footyRating: "Footy Rating",
  shots: "Total Shots",
  shotsOnTarget: "Shots on Target",
  keyPasses: "Key Passes",
  dribblesCompleted: "Dribbles Completed",
  duelsWon: "Duels Won",
  yellowToRedCards: "Yellow to Red",
};

export function formatStatLabel(statKey: ComparisonImageStatKey) {
  return (
    statLabelMap[statKey] ??
    statKey
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      .replace(/_/g, " ")
      .replace(/^\w/, (letter) => letter.toUpperCase())
  );
}
// Labels used to show player stat names in the UI.

export const generalStats = [
  { key: "dateOfBirth", label: "Age" },
  { key: "heightCm", label: "Height" },
  { key: "primaryPosition", label: "Position" },
  { key: "currentClubId", label: "Team" },
  { key: "rating", label: "Footy IQ Rating" },
];

export const attackingStats = [
  { key: "goals", label: "Goals" },
  { key: "assists", label: "Assists" },
  { key: "shots", label: "Total Shots" },
  { key: "shotsOnTarget", label: "Shots On Target" },
  { key: "passes", label: "Passes" },
  { key: "keyPasses", label: "Key Passes" },
  { key: "dribbles", label: "Dribbles" },
  { key: "dribblesCompleted", label: "Dribbles Completed" },
];

export const defendingStats = [
  { key: "interceptions", label: "Interceptions" },
  { key: "tackles", label: "Tackles" },
  { key: "blocks", label: "Blocks" },
  { key: "duels", label: "Duels" },
  { key: "duelsWon", label: "Duels Won" },
  { key: "saves", label: "Saves" },
  { key: "conceded", label: "Goals Conceded" },
];

export const cardStats = [
  { key: "yellowCards", label: "Yellow Cards" },
  { key: "yellowToRedCards", label: "Yellow to Red Cards" },
  { key: "redCards", label: "Red Cards" },
];


export const compareTabs = [
  { key: "general", label: "General" },
  { key: "attacking", label: "Attacking" },
  { key: "defending", label: "Defending" },
  { key: "cards", label: "Cards" },
  { key: "insights", label: "AI Insights" },
] as const;

export type TabType = (typeof compareTabs)[number]["key"];
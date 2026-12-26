import fs from "fs";

import prisma from "@/lib/prisma";
import { buildIndexedComparisons } from "./create-index-comps";



export async function buildCompData() {
  const {
    plainComparisons,
    themeIndexedComparisons,
    playerIndexedComparisons,
  } = await buildIndexedComparisons();

  fs.writeFileSync(
    "features/compare/data/indexed-comparisons.json",
    JSON.stringify(plainComparisons, null, 2),
  );

  fs.writeFileSync(
    "features/compare/data/theme-indexed-comparisons.json",
    JSON.stringify(themeIndexedComparisons, null, 2),
  );
  fs.writeFileSync(
    "features/compare/data/player-indexed-comparisons.json",
    JSON.stringify(playerIndexedComparisons, null, 2),
  );
}

async function main() {
  try {
    await buildCompData();
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error("Comparison data build failed:", error);
  process.exitCode = 1;
});

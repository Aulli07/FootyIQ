import canonicalJson from "@/data/processed/canonical-store.json";
import { StatsSource } from "@/generated/prisma/enums";
import type { FootballDataStore } from "@/shared/types/stats-schema";

const store = canonicalJson as FootballDataStore;
const batchSize = 500;

function assertUniqueIds(label: string, rows: { id: string }[]) {
  const ids = new Set<string>();

  for (const row of rows) {
    if (ids.has(row.id)) {
      throw new Error(`${label} contains duplicate id "${row.id}".`);
    }

    ids.add(row.id);
  }

  return ids;
}

function validateStore() {
  const competitionIds = assertUniqueIds("Competitions", store.competitions);
  const seasonIds = assertUniqueIds("Seasons", store.seasons);
  const clubIds = assertUniqueIds("Clubs", store.clubs);
  const playerIds = assertUniqueIds("Players", store.players);
  assertUniqueIds("Player-season stats", store.stats);

  for (const club of store.clubs) {
    if (club.leagueId && !competitionIds.has(club.leagueId)) {
      throw new Error(
        `Club "${club.id}" references missing competition "${club.leagueId}".`,
      );
    }
  }

  for (const player of store.players) {
    if (player.currentClubId && !clubIds.has(player.currentClubId)) {
      throw new Error(
        `Player "${player.id}" references missing club "${player.currentClubId}".`,
      );
    }

    toDate(player.dateOfBirth, `Player "${player.id}" dateOfBirth`);
  }

  for (const stat of store.stats) {
    if (!playerIds.has(stat.playerId)) {
      throw new Error(
        `Stat "${stat.id}" references missing player "${stat.playerId}".`,
      );
    }
    if (!seasonIds.has(stat.seasonId)) {
      throw new Error(
        `Stat "${stat.id}" references missing season "${stat.seasonId}".`,
      );
    }
    if (!clubIds.has(stat.clubId)) {
      throw new Error(
        `Stat "${stat.id}" references missing club "${stat.clubId}".`,
      );
    }
    if (!competitionIds.has(stat.competitionId)) {
      throw new Error(
        `Stat "${stat.id}" references missing competition "${stat.competitionId}".`,
      );
    }

    toDate(stat.updatedAt, `Stat "${stat.id}" updatedAt`);
    toPrismaSource(stat.source);
  }
}

function toDate(value: string | null | undefined, label: string) {
  if (!value) {
    return null;
  }

  const date = new Date(`${value.slice(0, 10)}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`${label} is not a valid date: "${value}".`);
  }

  return date;
}

function toPrismaSource(source: string): StatsSource {
  switch (source) {
    case "legacy":
      return StatsSource.legacy;
    case "manual":
      return StatsSource.manual;
    case "api-football":
      return StatsSource.api_football;
    default:
      throw new Error(`Unsupported stats source "${source}".`);
  }
}

async function insertInBatches<T>(
  label: string,
  rows: T[],
  insert: (batch: T[]) => Promise<{ count: number }>,
) {
  let inserted = 0;

  for (let index = 0; index < rows.length; index += batchSize) {
    const batch = rows.slice(index, index + batchSize);
    const result = await insert(batch);
    inserted += result.count;
    console.log(`${label}: ${Math.min(index + batch.length, rows.length)} of ${rows.length} processed`);
  }

  console.log(`${label}: inserted ${inserted} of ${rows.length} rows.`);
}

async function main() {
  validateStore();

  if (process.argv.includes("--dry-run")) {
    console.log("Dry run passed. No database connection or writes were made.");
    console.log(
      `Ready to import ${store.competitions.length} competitions, ${store.seasons.length} seasons, ${store.clubs.length} clubs, ${store.players.length} players, and ${store.stats.length} player-season stats.`,
    );
    return;
  }

  const { default: prisma } = await import("@/lib/prisma");
  await prisma.$connect();
  try {
    // Check every target table before beginning the import.
    await Promise.all([
      prisma.competition.count(),
      prisma.season.count(),
      prisma.club.count(),
      prisma.player.count(),
      prisma.playerSeasonStats.count(),
    ]);

    await insertInBatches("Competitions", store.competitions, (data) =>
      prisma.competition.createMany({ data, skipDuplicates: true }),
    );

    await insertInBatches("Seasons", store.seasons, (data) =>
      prisma.season.createMany({ data, skipDuplicates: true }),
    );

    await insertInBatches("Clubs", store.clubs, (data) =>
      prisma.club.createMany({ data, skipDuplicates: true }),
    );

    const players = store.players.map((player) => ({
      ...player,
      nationality: player.nationality ?? null,
      heightCm: Number.isFinite(player.heightCm) ? player.heightCm : null,
      dateOfBirth: toDate(
        player.dateOfBirth,
        `Player "${player.id}" dateOfBirth`,
      ),
      primaryPosition: player.primaryPosition ?? null,
      imageUrl: player.imageUrl ?? null,
      currentClubId: player.currentClubId ?? null,
    }));

    await insertInBatches("Players", players, (data) =>
      prisma.player.createMany({ data, skipDuplicates: true }),
    );

    const stats = store.stats.map((stat) => ({
      ...stat,
      source: toPrismaSource(stat.source),
      updatedAt: new Date(stat.updatedAt),
    }));

    await insertInBatches("Player-season stats", stats, (data) =>
      prisma.playerSeasonStats.createMany({ data, skipDuplicates: true }),
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error("Canonical data import failed:", error);
  process.exitCode = 1;
});

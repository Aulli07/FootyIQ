import prisma from "@/lib/prisma";
import { StatsSource } from "@/generated/prisma/enums";
import type {
  Club,
  Competition,
  FootballDataStore,
  Player,
  PlayerSeasonStats,
  Season,
} from "@/shared/types/stats-schema";

function formatSource(source: StatsSource): PlayerSeasonStats["source"] {
  switch (source) {
    case StatsSource.legacy:
      return "legacy";
    case StatsSource.manual:
      return "manual";
    case StatsSource.api_football:
      return "api-football";
  }
}

function formatDate(date: Date | null): string | null {
  return date?.toISOString().slice(0, 10) ?? null;
}

export async function getFootballDataStore(): Promise<FootballDataStore> {
  const [players, clubs, competitions, seasons, stats] = await Promise.all([
    prisma.player.findMany({ orderBy: { id: "asc" } }),
    prisma.club.findMany({ orderBy: { id: "asc" } }),
    prisma.competition.findMany({ orderBy: { id: "asc" } }),
    prisma.season.findMany({ orderBy: { id: "asc" } }),
    prisma.playerSeasonStats.findMany({ orderBy: { id: "asc" } }),
  ]);

  return {
    players: players.map(
      (player): Player => ({
        id: player.id,
        fullName: player.fullName,
        nationality: player.nationality,
        dateOfBirth: formatDate(player.dateOfBirth),
        heightCm: player.heightCm,
        primaryPosition: player.primaryPosition,
        imageUrl: player.imageUrl,
        currentClubId: player.currentClubId,
      }),
    ),
    clubs: clubs.map(
      (club): Club => ({
        id: club.id,
        name: club.name,
        shortName: club.shortName,
        country: club.country,
        leagueId: club.leagueId,
        logoUrl: club.logoUrl,
      }),
    ),
    competitions: competitions.map(
      (competition): Competition => ({
        id: competition.id,
        name: competition.name,
        country: competition.country,
        type: competition.type,
        logoUrl: competition.logoUrl,
        aliases: competition.aliases,
      }),
    ),
    seasons: seasons.map(
      (season): Season => ({
        id: season.id,
        label: season.label,
        startYear: season.startYear,
        endYear: season.endYear,
        isCurrent: season.isCurrent,
      }),
    ),
    stats: stats.map(
      (stat): PlayerSeasonStats => ({
        id: stat.id,
        playerId: stat.playerId,
        seasonId: stat.seasonId,
        clubId: stat.clubId,
        competitionId: stat.competitionId,
        competitionType: stat.competitionType,
        appearances: stat.appearances,
        minutes: stat.minutes,
        goals: stat.goals,
        assists: stat.assists,
        saves: stat.saves,
        conceded: stat.conceded,
        shots: stat.shots,
        shotsOnTarget: stat.shotsOnTarget,
        passes: stat.passes,
        keyPasses: stat.keyPasses,
        dribbles: stat.dribbles,
        dribblesCompleted: stat.dribblesCompleted,
        interceptions: stat.interceptions,
        tackles: stat.tackles,
        blocks: stat.blocks,
        duels: stat.duels,
        duelsWon: stat.duelsWon,
        yellowCards: stat.yellowCards,
        yellowToRedCards: stat.yellowToRedCards,
        redCards: stat.redCards,
        source: formatSource(stat.source),
        rating: stat.rating,
        updatedAt: stat.updatedAt.toISOString(),
      }),
    ),
  };
}

-- CreateEnum
CREATE TYPE "StatsSource" AS ENUM ('legacy', 'manual', 'api-football');

-- CreateTable
CREATE TABLE "club" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "shortName" TEXT,
    "slug" TEXT,
    "country" TEXT,
    "leagueId" TEXT,
    "logoUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "club_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "player" (
    "id" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "slug" TEXT,
    "nationality" TEXT,
    "dateOfBirth" DATE,
    "heightCm" INTEGER,
    "preferredFoot" TEXT,
    "primaryPosition" TEXT,
    "imageUrl" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "currentClubId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "player_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "competition" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "logoUrl" TEXT NOT NULL,
    "aliases" TEXT[] DEFAULT ARRAY[]::TEXT[],

    CONSTRAINT "competition_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "season" (
    "id" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "startYear" INTEGER NOT NULL,
    "endYear" INTEGER NOT NULL,
    "isCurrent" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "season_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "player_season_stats" (
    "id" TEXT NOT NULL,
    "playerId" TEXT NOT NULL,
    "seasonId" TEXT NOT NULL,
    "clubId" TEXT NOT NULL,
    "competitionId" TEXT NOT NULL,
    "competitionType" TEXT NOT NULL,
    "appearances" INTEGER NOT NULL,
    "minutes" INTEGER NOT NULL,
    "goals" INTEGER NOT NULL,
    "assists" INTEGER NOT NULL,
    "saves" INTEGER NOT NULL,
    "conceded" INTEGER NOT NULL,
    "shots" INTEGER NOT NULL,
    "shotsOnTarget" INTEGER NOT NULL,
    "passes" INTEGER NOT NULL,
    "keyPasses" INTEGER NOT NULL,
    "dribbles" INTEGER NOT NULL,
    "dribblesCompleted" INTEGER NOT NULL,
    "interceptions" INTEGER NOT NULL,
    "tackles" INTEGER NOT NULL,
    "blocks" INTEGER NOT NULL,
    "duels" INTEGER NOT NULL,
    "duelsWon" INTEGER NOT NULL,
    "yellowCards" INTEGER NOT NULL,
    "yellowToRedCards" INTEGER NOT NULL,
    "redCards" INTEGER NOT NULL,
    "source" "StatsSource" NOT NULL,
    "rating" DOUBLE PRECISION NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "player_season_stats_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "player_career_stats" (
    "id" TEXT NOT NULL,
    "playerId" TEXT NOT NULL,
    "appearances" INTEGER NOT NULL,
    "starts" INTEGER,
    "minutes" INTEGER NOT NULL,
    "goals" INTEGER NOT NULL,
    "assists" INTEGER NOT NULL,
    "shots" INTEGER NOT NULL,
    "shotsOnTarget" INTEGER NOT NULL,
    "keyPasses" INTEGER NOT NULL,
    "chancesCreated" INTEGER NOT NULL,
    "dribbles" INTEGER NOT NULL,
    "dribblesCompleted" INTEGER,
    "interceptions" INTEGER NOT NULL,
    "tackles" INTEGER NOT NULL,
    "dribbledPast" INTEGER NOT NULL,
    "clearances" INTEGER NOT NULL,
    "groundDuelsWon" INTEGER NOT NULL,
    "blockedShots" INTEGER NOT NULL,
    "yellowCards" INTEGER NOT NULL,
    "yellowToRedCards" INTEGER NOT NULL,
    "redCards" INTEGER NOT NULL,
    "averageRating" DOUBLE PRECISION,
    "titlesWon" INTEGER,
    "awards" INTEGER,
    "source" "StatsSource" NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "player_career_stats_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "club_slug_key" ON "club"("slug");

-- CreateIndex
CREATE INDEX "club_name_idx" ON "club"("name");

-- CreateIndex
CREATE INDEX "club_country_idx" ON "club"("country");

-- CreateIndex
CREATE INDEX "club_leagueId_idx" ON "club"("leagueId");

-- CreateIndex
CREATE UNIQUE INDEX "player_slug_key" ON "player"("slug");

-- CreateIndex
CREATE INDEX "player_fullName_idx" ON "player"("fullName");

-- CreateIndex
CREATE INDEX "player_currentClubId_idx" ON "player"("currentClubId");

-- CreateIndex
CREATE INDEX "player_nationality_idx" ON "player"("nationality");

-- CreateIndex
CREATE INDEX "player_primaryPosition_idx" ON "player"("primaryPosition");

-- CreateIndex
CREATE INDEX "player_season_stats_playerId_seasonId_idx" ON "player_season_stats"("playerId", "seasonId");

-- CreateIndex
CREATE INDEX "player_season_stats_clubId_seasonId_idx" ON "player_season_stats"("clubId", "seasonId");

-- CreateIndex
CREATE INDEX "player_season_stats_competitionId_seasonId_idx" ON "player_season_stats"("competitionId", "seasonId");

-- CreateIndex
CREATE INDEX "player_career_stats_playerId_idx" ON "player_career_stats"("playerId");

-- AddForeignKey
ALTER TABLE "club" ADD CONSTRAINT "club_leagueId_fkey" FOREIGN KEY ("leagueId") REFERENCES "competition"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "player" ADD CONSTRAINT "player_currentClubId_fkey" FOREIGN KEY ("currentClubId") REFERENCES "club"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "player_season_stats" ADD CONSTRAINT "player_season_stats_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "player"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "player_season_stats" ADD CONSTRAINT "player_season_stats_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "season"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "player_season_stats" ADD CONSTRAINT "player_season_stats_clubId_fkey" FOREIGN KEY ("clubId") REFERENCES "club"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "player_season_stats" ADD CONSTRAINT "player_season_stats_competitionId_fkey" FOREIGN KEY ("competitionId") REFERENCES "competition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "player_career_stats" ADD CONSTRAINT "player_career_stats_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "player"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

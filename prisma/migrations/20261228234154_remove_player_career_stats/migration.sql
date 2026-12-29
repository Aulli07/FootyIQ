/*
  Warnings:

  - You are about to drop the `player_career_stats` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "player_career_stats" DROP CONSTRAINT "player_career_stats_playerId_fkey";

-- DropTable
DROP TABLE "player_career_stats";

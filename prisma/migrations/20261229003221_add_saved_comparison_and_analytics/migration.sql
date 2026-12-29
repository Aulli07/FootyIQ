/*
  Warnings:

  - You are about to drop the `post_attachment` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `post_comparison_reference` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "post" DROP CONSTRAINT "post_attachmentId_fkey";

-- DropForeignKey
ALTER TABLE "post_comparison_reference" DROP CONSTRAINT "post_comparison_reference_postId_fkey";

-- DropIndex
DROP INDEX "post_attachmentId_key";

-- AlterTable
ALTER TABLE "post" ADD COLUMN     "comparisonStats" JSONB;

-- DropTable
DROP TABLE "post_attachment";

-- DropTable
DROP TABLE "post_comparison_reference";

-- CreateTable
CREATE TABLE "follow" (
    "followerId" TEXT NOT NULL,
    "followingId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "follow_pkey" PRIMARY KEY ("followerId","followingId")
);

-- CreateTable
CREATE TABLE "saved_comparison" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "context" TEXT NOT NULL,
    "playerAId" TEXT NOT NULL,
    "playerBId" TEXT NOT NULL,
    "scopeA" JSONB NOT NULL,
    "scopeB" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "saved_comparison_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "player_analytics" (
    "playerId" TEXT NOT NULL,
    "searchCount" INTEGER NOT NULL DEFAULT 0,
    "viewCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "player_analytics_pkey" PRIMARY KEY ("playerId")
);

-- CreateTable
CREATE TABLE "comparison_analytics" (
    "comparisonId" TEXT NOT NULL,
    "searchCount" INTEGER NOT NULL DEFAULT 0,
    "viewCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "comparison_analytics_pkey" PRIMARY KEY ("comparisonId")
);

-- CreateIndex
CREATE INDEX "follow_followingId_createdAt_idx" ON "follow"("followingId", "createdAt");

-- CreateIndex
CREATE INDEX "saved_comparison_userId_createdAt_idx" ON "saved_comparison"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "saved_comparison_playerAId_idx" ON "saved_comparison"("playerAId");

-- CreateIndex
CREATE INDEX "saved_comparison_playerBId_idx" ON "saved_comparison"("playerBId");

-- CreateIndex
CREATE INDEX "saved_comparison_context_idx" ON "saved_comparison"("context");

-- CreateIndex
CREATE INDEX "post_attachmentId_idx" ON "post"("attachmentId");

-- AddForeignKey
ALTER TABLE "follow" ADD CONSTRAINT "follow_followerId_fkey" FOREIGN KEY ("followerId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "follow" ADD CONSTRAINT "follow_followingId_fkey" FOREIGN KEY ("followingId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "saved_comparison" ADD CONSTRAINT "saved_comparison_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "saved_comparison" ADD CONSTRAINT "saved_comparison_playerAId_fkey" FOREIGN KEY ("playerAId") REFERENCES "player"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "saved_comparison" ADD CONSTRAINT "saved_comparison_playerBId_fkey" FOREIGN KEY ("playerBId") REFERENCES "player"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "player_analytics" ADD CONSTRAINT "player_analytics_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "player"("id") ON DELETE CASCADE ON UPDATE CASCADE;

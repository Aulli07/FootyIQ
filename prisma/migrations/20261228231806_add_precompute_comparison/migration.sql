-- CreateEnum
CREATE TYPE "PostKind" AS ENUM ('post', 'comparison-post');

-- CreateTable
CREATE TABLE "post" (
    "id" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "type" "PostKind" NOT NULL DEFAULT 'post',
    "content" TEXT NOT NULL,
    "attachmentId" TEXT,
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "post_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "post_attachment" (
    "id" TEXT NOT NULL,
    "comparisonId" TEXT,
    "stats" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "post_attachment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "post_comment" (
    "id" TEXT NOT NULL,
    "postId" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "post_comment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "post_like" (
    "id" TEXT NOT NULL,
    "postId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "post_like_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "post_view" (
    "id" TEXT NOT NULL,
    "postId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "post_view_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "post_player_reference" (
    "postId" TEXT NOT NULL,
    "playerId" TEXT NOT NULL,

    CONSTRAINT "post_player_reference_pkey" PRIMARY KEY ("postId","playerId")
);

-- CreateTable
CREATE TABLE "post_club_reference" (
    "postId" TEXT NOT NULL,
    "clubId" TEXT NOT NULL,

    CONSTRAINT "post_club_reference_pkey" PRIMARY KEY ("postId","clubId")
);

-- CreateTable
CREATE TABLE "post_comparison_reference" (
    "postId" TEXT NOT NULL,
    "comparisonId" TEXT NOT NULL,

    CONSTRAINT "post_comparison_reference_pkey" PRIMARY KEY ("postId","comparisonId")
);

-- CreateTable
CREATE TABLE "precompute_comparison" (
    "id" TEXT NOT NULL,
    "context" TEXT NOT NULL,
    "playerAId" TEXT NOT NULL,
    "playerBId" TEXT NOT NULL,
    "scopeA" JSONB NOT NULL,
    "scopeB" JSONB NOT NULL,
    "themeIds" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "precompute_comparison_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "post_attachmentId_key" ON "post"("attachmentId");

-- CreateIndex
CREATE INDEX "post_authorId_createdAt_idx" ON "post"("authorId", "createdAt");

-- CreateIndex
CREATE INDEX "post_createdAt_idx" ON "post"("createdAt");

-- CreateIndex
CREATE INDEX "post_attachment_comparisonId_idx" ON "post_attachment"("comparisonId");

-- CreateIndex
CREATE INDEX "post_comment_postId_createdAt_idx" ON "post_comment"("postId", "createdAt");

-- CreateIndex
CREATE INDEX "post_comment_authorId_createdAt_idx" ON "post_comment"("authorId", "createdAt");

-- CreateIndex
CREATE INDEX "post_like_userId_createdAt_idx" ON "post_like"("userId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "post_like_postId_userId_key" ON "post_like"("postId", "userId");

-- CreateIndex
CREATE INDEX "post_view_postId_createdAt_idx" ON "post_view"("postId", "createdAt");

-- CreateIndex
CREATE INDEX "post_view_userId_createdAt_idx" ON "post_view"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "post_player_reference_playerId_postId_idx" ON "post_player_reference"("playerId", "postId");

-- CreateIndex
CREATE INDEX "post_club_reference_clubId_postId_idx" ON "post_club_reference"("clubId", "postId");

-- CreateIndex
CREATE INDEX "post_comparison_reference_comparisonId_postId_idx" ON "post_comparison_reference"("comparisonId", "postId");

-- CreateIndex
CREATE INDEX "precompute_comparison_playerAId_idx" ON "precompute_comparison"("playerAId");

-- CreateIndex
CREATE INDEX "precompute_comparison_playerBId_idx" ON "precompute_comparison"("playerBId");

-- CreateIndex
CREATE INDEX "precompute_comparison_context_idx" ON "precompute_comparison"("context");

-- AddForeignKey
ALTER TABLE "post" ADD CONSTRAINT "post_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post" ADD CONSTRAINT "post_attachmentId_fkey" FOREIGN KEY ("attachmentId") REFERENCES "post_attachment"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post_comment" ADD CONSTRAINT "post_comment_postId_fkey" FOREIGN KEY ("postId") REFERENCES "post"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post_comment" ADD CONSTRAINT "post_comment_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post_like" ADD CONSTRAINT "post_like_postId_fkey" FOREIGN KEY ("postId") REFERENCES "post"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post_like" ADD CONSTRAINT "post_like_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post_view" ADD CONSTRAINT "post_view_postId_fkey" FOREIGN KEY ("postId") REFERENCES "post"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post_view" ADD CONSTRAINT "post_view_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post_player_reference" ADD CONSTRAINT "post_player_reference_postId_fkey" FOREIGN KEY ("postId") REFERENCES "post"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post_player_reference" ADD CONSTRAINT "post_player_reference_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "player"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post_club_reference" ADD CONSTRAINT "post_club_reference_postId_fkey" FOREIGN KEY ("postId") REFERENCES "post"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post_club_reference" ADD CONSTRAINT "post_club_reference_clubId_fkey" FOREIGN KEY ("clubId") REFERENCES "club"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post_comparison_reference" ADD CONSTRAINT "post_comparison_reference_postId_fkey" FOREIGN KEY ("postId") REFERENCES "post"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "precompute_comparison" ADD CONSTRAINT "precompute_comparison_playerAId_fkey" FOREIGN KEY ("playerAId") REFERENCES "player"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "precompute_comparison" ADD CONSTRAINT "precompute_comparison_playerBId_fkey" FOREIGN KEY ("playerBId") REFERENCES "player"("id") ON DELETE CASCADE ON UPDATE CASCADE;

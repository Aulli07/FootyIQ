import "server-only";

import type { Prisma } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import type { CommentType } from "../types/comment";
import type { PostType, UploadPostInput } from "../types/post";

const postInclude = {
  author: { select: { id: true, name: true, username: true, image: true } },
  comments: {
    orderBy: { createdAt: "asc" as const },
    include: {
      author: { select: { id: true, name: true, username: true, image: true } },
    },
  },
  likes: { select: { id: true, userId: true, createdAt: true } },
  views: { select: { id: true, userId: true, createdAt: true } },
  playerReferences: { select: { playerId: true } },
  clubReferences: { select: { clubId: true } },
} satisfies Prisma.PostInclude;

type PostRow = Prisma.PostGetPayload<{ include: typeof postInclude }>;

export type PostWithComments = {
  post: PostType;
  comments: CommentType[];
};

export async function getPostsFromDatabase(options: {
  currentUserId: string;
  feed?: "for-you" | "following";
  authorId?: string;
  playerIds?: string[];
  take?: number;
}): Promise<PostWithComments[]> {
  const followingIds =
    options.feed === "following"
      ? (
          await prisma.follow.findMany({
            where: { followerId: options.currentUserId },
            select: { followingId: true },
          })
        ).map((follow) => follow.followingId)
      : undefined;
  if (followingIds && followingIds.length === 0) return [];

  const rows = await prisma.post.findMany({
    where: {
      ...(options.authorId ? { authorId: options.authorId } : {}),
      ...(followingIds ? { authorId: { in: followingIds } } : {}),
      ...(options.playerIds?.length
        ? {
            playerReferences: { some: { playerId: { in: options.playerIds } } },
          }
        : {}),
    },
    include: postInclude,
    orderBy: { createdAt: "desc" },
    take: options.take ?? 100,
  });

  return rows.map((row) => mapPost(row, options.currentUserId));
}

export async function getPostFromDatabase(
  postId: string,
  currentUserId: string,
): Promise<PostWithComments | null> {
  const row = await prisma.post.findUnique({
    where: { id: postId },
    include: postInclude,
  });
  return row ? mapPost(row, currentUserId) : null;
}

export async function createPostInDatabase(
  authorId: string,
  input: UploadPostInput,
): Promise<PostWithComments> {
  const content = input.content.trim();
  if (!content) throw new Error("Post content is required.");
  if (content.length > 10000) throw new Error("Post content is too long.");

  let playerIds: string[] = [];
  let clubIds: string[] = [];
  if (input.comparisonId) {
    const [precomputed, saved] = await Promise.all([
      prisma.precomputeComparison.findUnique({
        where: { id: input.comparisonId },
        select: { playerAId: true, playerBId: true },
      }),
      prisma.savedComparison.findUnique({
        where: { id: input.comparisonId },
        select: { userId: true, playerAId: true, playerBId: true },
      }),
    ]);
    const comparison =
      precomputed ?? (saved?.userId === authorId ? saved : null);
    if (!comparison)
      throw new Error("The selected comparison could not be found.");
    playerIds = [...new Set([comparison.playerAId, comparison.playerBId])];
    clubIds = [
      ...new Set(
        (
          await prisma.player.findMany({
            where: { id: { in: playerIds }, currentClubId: { not: null } },
            select: { currentClubId: true },
          })
        ).flatMap((player) =>
          player.currentClubId ? [player.currentClubId] : [],
        ),
      ),
    ];
  }

  const row = await prisma.post.create({
    data: {
      authorId,
      type: input.comparisonId ? "comparisonPost" : "post",
      content,
      attachmentId: input.comparisonId ?? null,
      comparisonStats: input.comparisonStats as
        | Prisma.InputJsonValue
        | undefined,
      ...(playerIds.length
        ? {
            playerReferences: {
              create: playerIds.map((playerId) => ({ playerId })),
            },
          }
        : {}),
      ...(clubIds.length
        ? { clubReferences: { create: clubIds.map((clubId) => ({ clubId })) } }
        : {}),
    },
    include: postInclude,
  });
  return mapPost(row, authorId);
}

export async function createPostComment(
  postId: string,
  authorId: string,
  content: string,
): Promise<CommentType> {
  const normalized = content.trim();
  if (!normalized) throw new Error("Comment content is required.");
  if (normalized.length > 3000) throw new Error("Comment is too long.");
  const row = await prisma.postComment.create({
    data: { postId, authorId, content: normalized },
    include: {
      author: { select: { id: true, name: true, username: true, image: true } },
    },
  });
  return {
    id: row.id,
    postId: row.postId,
    authorId: row.authorId,
    author: row.author,
    content: row.content,
    tags: row.tags,
    createdAt: row.createdAt.toISOString(),
  };
}

export async function togglePostLike(
  postId: string,
  userId: string,
): Promise<boolean> {
  const existing = await prisma.postLike.findUnique({
    where: { postId_userId: { postId, userId } },
    select: { id: true },
  });
  if (existing) {
    await prisma.postLike.delete({
      where: { postId_userId: { postId, userId } },
    });
    return false;
  }
  await prisma.postLike.create({ data: { postId, userId } });
  return true;
}

export async function recordPostView(
  postId: string,
  userId: string,
): Promise<void> {
  await prisma.postView.create({ data: { postId, userId } });
}

function mapPost(row: PostRow, currentUserId: string): PostWithComments {
  const post: PostType = {
    id: row.id,
    authorId: row.authorId,
    author: row.author,
    type: row.type === "comparisonPost" ? "comparison-post" : "post",
    content: row.content,
    attachmentId: row.attachmentId,
    comparisonStats: isObject(row.comparisonStats)
      ? (row.comparisonStats as PostType["comparisonStats"])
      : null,
    references: {
      players: row.playerReferences.map((reference) => reference.playerId),
      clubs: row.clubReferences.map((reference) => reference.clubId),
    },
    tags: row.tags,
    createdAt: row.createdAt.toISOString(),
    counts: {
      likeCount: row.likes.length,
      commentCount: row.comments.length,
      viewCount: row.views.length,
    },
    likedByCurrentUser: row.likes.some((like) => like.userId === currentUserId),
  };
  const comments = row.comments.map((comment) => ({
    id: comment.id,
    postId: comment.postId,
    authorId: comment.authorId,
    author: comment.author,
    content: comment.content,
    tags: comment.tags,
    createdAt: comment.createdAt.toISOString(),
  }));
  return { post, comments };
}

function isObject(value: Prisma.JsonValue | null): boolean {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

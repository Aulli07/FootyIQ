"use client";

import type { CommentType } from "../types/comment";
import type { PostType, UploadPostInput } from "../types/post";

export type PostWithComments = { post: PostType; comments: CommentType[] };

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  const payload: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      payload && typeof payload === "object" && "error" in payload
        ? String((payload as { error: unknown }).error)
        : "Post request failed.";
    throw new Error(message);
  }
  return payload as T;
}

/** Pull the current feed from Post and its related engagement rows. */
export async function syncPostsFromDatabase(
  feed: "for-you" | "following" = "for-you",
): Promise<PostWithComments[]> {
  const result = await request<{ posts: PostWithComments[] }>(
    `/api/posts?feed=${feed}`,
    { cache: "no-store" },
  );
  return result.posts;
}

export async function syncPostsByAuthor(
  authorId: string,
): Promise<PostWithComments[]> {
  const result = await request<{ posts: PostWithComments[] }>(
    `/api/posts?authorId=${encodeURIComponent(authorId)}`,
    { cache: "no-store" },
  );
  return result.posts;
}

export async function syncPostsForPlayers(
  playerIds: string[],
): Promise<PostWithComments[]> {
  const result = await request<{ posts: PostWithComments[] }>(
    `/api/posts?playerIds=${encodeURIComponent(playerIds.join(","))}`,
    { cache: "no-store" },
  );
  return result.posts;
}

export async function fetchPostFromDatabase(
  postId: string,
): Promise<PostWithComments> {
  return request<PostWithComments>(`/api/posts/${encodeURIComponent(postId)}`, {
    cache: "no-store",
  });
}

export async function uploadPostToDatabase(
  input: UploadPostInput,
): Promise<PostWithComments> {
  return request<PostWithComments>("/api/posts", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function uploadCommentToDatabase(
  postId: string,
  content: string,
): Promise<CommentType> {
  const result = await request<{ comment: CommentType }>(
    `/api/posts/${encodeURIComponent(postId)}/comments`,
    {
      method: "POST",
      body: JSON.stringify({ content }),
    },
  );
  return result.comment;
}

export async function toggleLikeInDatabase(postId: string): Promise<boolean> {
  const result = await request<{ liked: boolean }>(
    `/api/posts/${encodeURIComponent(postId)}/likes`,
    { method: "POST" },
  );
  return result.liked;
}

export async function uploadPostViewToDatabase(postId: string): Promise<void> {
  await request<{ recorded: boolean }>(
    `/api/posts/${encodeURIComponent(postId)}/views`,
    { method: "POST" },
  );
}

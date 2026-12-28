"use client";

import {
  PostAnalyticsStoreType,
  PostAnalyticsType,
} from "@/features/posts/types/hydrated";
import type { LikesByPostId } from "@/features/posts/types/like";
import type { CommentsByPostId } from "@/features/posts/types/comment";
import type { ViewsByPostId } from "@/features/posts/types/view";
import type { PostAttachmentsByPostId } from "@/features/posts/types/attachment";

const STORAGE_KEY = "posts_analytics_storage_v2";

export function buildHydratedPostAnalyticsStore() {
  const hydratedPostAnalyticsStore = {
    ...getStoredPostAnalytics(),
  };

  initializePostAnalyticsStorage(hydratedPostAnalyticsStore);
  return hydratedPostAnalyticsStore;
}

export function buildPostAnalyticsStoreFromLookups({
  likesByPostId,
  commentsByPostId,
  viewsByPostId,
  attachmentsByPostId,
}: {
  likesByPostId: LikesByPostId;
  commentsByPostId: CommentsByPostId;
  viewsByPostId: ViewsByPostId;
  attachmentsByPostId: PostAttachmentsByPostId;
}) {
  const postIds = new Set([
    ...Object.keys(likesByPostId),
    ...Object.keys(commentsByPostId),
    ...Object.keys(viewsByPostId),
    ...Object.keys(attachmentsByPostId),
  ]);

  const analyticsStore: PostAnalyticsStoreType = {};

  postIds.forEach((postId) => {
    analyticsStore[postId] = {
      likeIds: likesByPostId[postId] ?? [],
      commentIds: commentsByPostId[postId] ?? [],
      viewIds: viewsByPostId[postId] ?? [],
      attachmentId: attachmentsByPostId[postId] ?? null,
    } satisfies PostAnalyticsType;
  });

  return analyticsStore;
}

export function initializePostAnalyticsStorage(
  analyticsHistory: PostAnalyticsStoreType,
) {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(analyticsHistory));
}

export function getStoredPostAnalytics(): PostAnalyticsStoreType {
  if (typeof window === "undefined") {
    return {};
  }

  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : {};
}

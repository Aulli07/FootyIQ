"use client";

import { FollowMappedType } from "@/features/posts/types/follow";

const STORAGE_KEY = "following_storage_v2";

export function buildHydratedFollowingStore() {
  const hydratedFollowingStore = { ...getStoredFollowings() };

  initializeFollowingStorage(hydratedFollowingStore);
  return hydratedFollowingStore;
}

export function initializeFollowingStorage(followingHistory: FollowMappedType) {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(followingHistory));
}

export function getStoredFollowings(): FollowMappedType {
  if (typeof window === "undefined") {
    return {};
  }

  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : {};
}

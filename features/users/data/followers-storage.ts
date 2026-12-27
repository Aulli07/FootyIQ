"use client";

import { FollowMappedType } from "@/features/posts/types/follow";

const STORAGE_KEY = "followers_storage_v2";

export function buildHydratedFollowersStore() {
  const hydratedFollowersStore = { ...getStoredFollowers() };
  initializeFollowersStorage(hydratedFollowersStore);
  return hydratedFollowersStore;
}

export function initializeFollowersStorage(followersHistory: FollowMappedType) {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(followersHistory));
}

export function getStoredFollowers(): FollowMappedType {
  if (typeof window === "undefined") {
    return {};
  }

  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : {};
}

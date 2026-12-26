"use client";

import { initializeCanonicalDataStore } from "@/shared/utils/canonical-lookups";
import type { FootballDataStore } from "@/shared/types/stats-schema";

export function CanonicalDataProvider({
  initialData,
  children,
}: {
  initialData: FootballDataStore;
  children: React.ReactNode;
}) {
  initializeCanonicalDataStore(initialData);
  return children;
}

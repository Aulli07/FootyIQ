"use client";

import React, { useCallback, useEffect, useState } from "react";

import { comparisonAnalyticsContext } from "./analytics-contexts";
import { ComparisonStoredAnalyticsType } from "@/features/compare/types/comparison-main-type";

export function ComparisonAnalyticsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [comparisonAnalytics, setComparisonAnalytics] =
    useState<ComparisonStoredAnalyticsType>({});

  const refreshComparisonAnalytics = useCallback(async () => {
    try {
      const response = await fetch("/api/comparisons/analytics", {
        cache: "no-store",
      });
      if (!response.ok) return;

      const analytics: unknown = await response.json();
      if (analytics && typeof analytics === "object" && !Array.isArray(analytics)) {
        setComparisonAnalytics(analytics as ComparisonStoredAnalyticsType);
      }
    } catch {
      // Analytics can refresh on a later comparison action or page load.
    }
  }, []);

  useEffect(() => {
    void refreshComparisonAnalytics();
  }, [refreshComparisonAnalytics]);

  return (
    <comparisonAnalyticsContext.Provider
      value={{ comparisonAnalytics, refreshComparisonAnalytics }}
    >
      {children}
    </comparisonAnalyticsContext.Provider>
  );
}

import { RefObject, useEffect } from "react";
import { useComparisonAnalytics } from "@/providers/analytics-contexts";
import { addSavedComparisonToStore } from "../engine/comparison-store";
import { toast } from "sonner";
import {
  NewComparisonType,
  SelectedComparisonContext,
} from "../types/comp-save-type";

export function useSaveComparison({
  selectedPlayers,
  selectedContexts,
  setCurrentComparisonId,
  lastComparisonKeyRef,
  isConfirmed = true,
}: {
  selectedPlayers: string[];
  selectedContexts: SelectedComparisonContext[];
  setCurrentComparisonId: React.Dispatch<React.SetStateAction<string | null>>;
  lastComparisonKeyRef: RefObject<string | null>;
  isConfirmed?: boolean;
}) {
  const { refreshComparisonAnalytics } = useComparisonAnalytics();
  const left = selectedContexts[0];
  const right = selectedContexts[1];
  const isComplete = Boolean(
    selectedPlayers[0] &&
    selectedPlayers[1] &&
    left?.context &&
    right?.context &&
    left.context === right.context,
  );

  useEffect(() => {
    if (!isConfirmed || !isComplete || !left?.context || !right?.context) {
      lastComparisonKeyRef.current = null;
      setCurrentComparisonId(null);
      return;
    }

    const comparison: NewComparisonType = {
      playerA: selectedPlayers[0],
      playerB: selectedPlayers[1],
      context: left.context,
      scopeA: left.scope,
      scopeB: right.scope,
    };

    const key = JSON.stringify(comparison);
    if (lastComparisonKeyRef.current === key) return;

    lastComparisonKeyRef.current = key;
    setCurrentComparisonId(null);

    void saveComparisonFromCompare(comparison)
      .then(async (comparisonId) => {
        addSavedComparisonToStore({ ...comparison, id: comparisonId });
        setCurrentComparisonId(comparisonId);
        await refreshComparisonAnalytics();
      })
      .catch((error: unknown) => {
        if (lastComparisonKeyRef.current === key) {
          lastComparisonKeyRef.current = null;
          setCurrentComparisonId(null);
        }
        toast.error(
          error instanceof Error
            ? error.message
            : "Could not save this comparison.",
        );
      });
  }, [
    isConfirmed,
    isComplete,
    left,
    right,
    selectedPlayers,
    setCurrentComparisonId,
    lastComparisonKeyRef,
    refreshComparisonAnalytics,
  ]);
}

export async function saveComparisonFromCompare(
  comparison: NewComparisonType,
): Promise<string> {
  const response = await fetch("/api/comparisons/saved", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(comparison),
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("Sign in to save and share this comparison.");
    }
    throw new Error("Could not save this comparison.");
  }

  const result: unknown = await response.json();
  if (
    !result ||
    typeof result !== "object" ||
    !("id" in result) ||
    typeof result.id !== "string"
  ) {
    throw new Error("The saved comparison response was invalid.");
  }

  return result.id;
}

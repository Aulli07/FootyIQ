import { Dispatch, SetStateAction } from "react";
import { SelectedComparisonContext } from "../types/comp-save-type";
import { createSelectedContext } from "../utils/get-comp-comtext";

import { create } from "zustand/react";


type ComparisonState = {
  selectedPlayers: string[];
  selectedContexts: SelectedComparisonContext[];
  setSelectedPlayers: Dispatch<SetStateAction<string[]>>;
  setSelectedContexts: Dispatch<SetStateAction<SelectedComparisonContext[]>>;
  confirmedComparisonKey: string | null;
  setConfirmedComparisonKey: Dispatch<SetStateAction<string | null>>;
};

export const useComparisonStore = create<ComparisonState>((set) => ({
  selectedPlayers: ["", ""],
  selectedContexts: [createSelectedContext(), createSelectedContext()],
  setSelectedPlayers: (nextPlayers) => 
    set((state) => ({
      selectedPlayers: 
        typeof nextPlayers === "function" 
          ? nextPlayers(state.selectedPlayers)
          : nextPlayers,
    })),
  setSelectedContexts: (nextContexts) =>
    set((state) => ({
      selectedContexts: 
        typeof nextContexts === "function"
          ? nextContexts(state.selectedContexts)
          : nextContexts
    })),
  confirmedComparisonKey: null,
  setConfirmedComparisonKey: (nextKey) =>
    set((state) => ({
      confirmedComparisonKey:
        typeof nextKey === "function" 
          ? nextKey(state.confirmedComparisonKey)
          : nextKey
    }))
}));

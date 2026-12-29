"use client";

import { useEffect, useState, type ReactNode } from "react";

import SearchInput from "@/features/search/components/search-bar";
import SearchedPlayerResults from "@/features/search/components/search-player-results";

import { getPlayerSearchResults } from "@/features/search/engine/search-engine";
import { getSuggestedPlayers } from "@/features/players/utils/suggested-players";


export default function HomePageClient({ children }: { children: ReactNode }) {
  const [isSearch, setIsSearch] = useState(false);
  const [focusSearch, setFocusSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<string[]>([]);

  function handleSearch(query: string) {
    setSearchQuery(query);
  }

  useEffect(() => {
    let isCurrent = true;
    void getPlayerSearchResults(searchQuery)
      .then((playerIds) => {
        if (isCurrent) setResults(playerIds);
      })
      .catch(() => {
        if (isCurrent) setResults([]);
      });

    return () => {
      isCurrent = false;
    };
  }, [searchQuery]);

  return (
    <div className="flex flex-col gap-3 pt-1">
      <div className="flex flex-col gap-4">
        <SearchInput
          setIsSearch={setIsSearch}
          onSearch={handleSearch}
          setFocusSearch={setFocusSearch}
          isFocusSearch={focusSearch}
        />

        {!isSearch && focusSearch && (
          <SearchedPlayerResults
            data={getSuggestedPlayers().slice(0, 5)}
            resultText="Suggested"
          />
        )}

        {isSearch && (
          <SearchedPlayerResults data={results} resultText="Search Results" />
        )}
      </div>

      {!isSearch && !focusSearch ? children : null}
    </div>
  );
}

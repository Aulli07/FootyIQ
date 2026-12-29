import Header from "@/shared/components/header";
import Comparison from "@/features/compare/components/comparison-row";
import { SYSTEM_COMPARISON_THEMES } from "@/features/compare/types/comparison-themes";
import { ComparisonThemeType } from "@/features/compare/types/comparison-theme-type";
import TopWeeklyComparisons from "@/features/compare/components/top-weekly-comparisons";
import { getPrecomputedComparisonStore } from "@/features/compare/services/comparison-data";
import PopularPlayers from "@/features/players/components/popular-players";
import HomePageClient from "@/features/home/components/home-page-client";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";



export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    redirect("/sign-in");
  }

  const { themeIndexedComparisons } = await getPrecomputedComparisonStore();

  return (
    <main className="w-full mt-3 px-4 text-light-text-primary dark:text-dark-text-primary">
      <Header headerText="FOOTY IQ" showLightMode />

      <HomePageClient>
        <div className="mt-2">
          {SYSTEM_COMPARISON_THEMES.map((theme) => (
            <ThemeComparisonSection
              key={theme.id}
              theme={theme}
              matchups={themeIndexedComparisons[theme.id] ?? []}
            />
          ))}
          <TopWeeklyComparisons />
          <PopularPlayers />
        </div>
      </HomePageClient>
    </main>
  );
}

function ThemeComparisonSection({
  theme,
  matchups,
}: {
  theme: ComparisonThemeType;
  matchups: string[];
}) {
  if (!matchups || matchups.length === 0) return null;

  return (
    <div>
      <Comparison comparisonIds={matchups} title={theme.title} />
    </div>
  );
}

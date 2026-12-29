import { getPrecomputedComparisonStore } from "@/features/compare/services/comparison-data";
import { getFootballDataStore } from "@/features/players/services/football-data";
import { CanonicalDataProvider } from "@/providers/canonical-data-provider";
import { ComparisonDataProvider } from "@/providers/comparison-data-provider";
import PagesLayoutClient from "./pages-layout-client";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export const dynamic = "force-dynamic";

export default async function PagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  const [initialData, initialComparisons] = await Promise.all([
    getFootballDataStore(),
    getPrecomputedComparisonStore(session?.user.id),
  ]);

  return (
    <CanonicalDataProvider initialData={initialData}>
      <ComparisonDataProvider initialData={initialComparisons}>
        <PagesLayoutClient>{children}</PagesLayoutClient>
      </ComparisonDataProvider>
    </CanonicalDataProvider>
  );
}

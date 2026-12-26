import { getFootballDataStore } from "@/features/players/services/football-data";
import { CanonicalDataProvider } from "@/providers/canonical-data-provider";
import PagesLayoutClient from "./pages-layout-client";

export const dynamic = "force-dynamic";

export default async function PagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialData = await getFootballDataStore();

  return (
    <CanonicalDataProvider initialData={initialData}>
      <PagesLayoutClient>{children}</PagesLayoutClient>
    </CanonicalDataProvider>
  );
}

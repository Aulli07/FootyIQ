import { getFootballDataStore } from "@/features/players/services/football-data";
import { CanonicalDataProvider } from "@/providers/canonical-data-provider";

export const dynamic = "force-dynamic";

export default async function PostViewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialData = await getFootballDataStore();

  return (
    <CanonicalDataProvider initialData={initialData}>
      {children}
    </CanonicalDataProvider>
  );
}
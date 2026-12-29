export async function getPlayerSearchResults(query: string): Promise<string[]> {
  const searchQuery = query.trim();
  if (!searchQuery) return [];

  const response = await fetch(
    `/api/search/players?q=${encodeURIComponent(searchQuery)}`,
  );
  if (!response.ok) return [];

  const playerIds: unknown = await response.json();
  return Array.isArray(playerIds) && playerIds.every((id) => typeof id === "string")
    ? playerIds
    : [];
}

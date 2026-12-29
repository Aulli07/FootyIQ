import prisma from "@/lib/prisma";
import { normalizeLabel } from "@/shared/utils/identity";

export async function searchPlayers(query: string): Promise<string[]> {
  const searchQuery = normalizeLabel(query);
  if (!searchQuery) return [];

  // Escape SQL LIKE metacharacters so user input is treated literally.
  const escapedQuery = searchQuery.replace(/[!%_]/g, "!$&");
  const prefixPattern = `${escapedQuery}%`;
  const containsPattern = `%${escapedQuery}%`;

  const players = await prisma.$queryRaw<Array<{ id: string }>>`
    SELECT "id"
    FROM "player"
    WHERE "fullName" ILIKE ${containsPattern} ESCAPE '!'
    ORDER BY
      CASE
        WHEN lower("fullName") = ${searchQuery} THEN 3
        WHEN lower("fullName") LIKE ${prefixPattern} ESCAPE '!' THEN 2
        ELSE 1
      END DESC,
      "fullName" ASC,
      "id" ASC
    LIMIT 20
  `;

  return players.map((player) => player.id);
}

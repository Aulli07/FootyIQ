import { NextResponse } from "next/server";
import { searchPlayers } from "@/features/search/services/player-search";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q") ?? "";
  const playerIds = await searchPlayers(query);

  return NextResponse.json(playerIds);
}

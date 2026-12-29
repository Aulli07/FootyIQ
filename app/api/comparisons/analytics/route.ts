import { NextResponse } from "next/server";

import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await prisma.comparisonAnalytics.findMany({
    select: { comparisonId: true, searchCount: true, viewCount: true },
  });

  return NextResponse.json(
    Object.fromEntries(
      rows.map((row) => [row.comparisonId, {
        id: row.comparisonId,
        searchCount: row.searchCount,
        viewCount: row.viewCount,
      }]),
    ),
  );
}

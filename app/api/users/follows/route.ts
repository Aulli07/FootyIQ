import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

const userSelect = { id: true, name: true, username: true, image: true } as const;

export async function GET(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });

  const url = new URL(request.url);
  const userId = url.searchParams.get("userId") || session.user.id;
  const direction = url.searchParams.get("direction") === "following" ? "following" : "followers";

  const rows = direction === "followers"
    ? await prisma.follow.findMany({
        where: { followingId: userId },
        orderBy: { createdAt: "desc" },
        select: { follower: { select: userSelect } },
      })
    : await prisma.follow.findMany({
        where: { followerId: userId },
        orderBy: { createdAt: "desc" },
        select: { following: { select: userSelect } },
      });

  const users = rows.map((row) => {
    const user = "follower" in row ? row.follower : row.following;
    return { ...user, image: user.image ?? "/images/default-avatar.png" };
  });
  return NextResponse.json({ users });
}

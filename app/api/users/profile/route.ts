import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

const publicUserSelect = {
  id: true,
  name: true,
  username: true,
  image: true,
  bio: true,
  verified: true,
  createdAt: true,
} as const;

export async function GET(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });

  const url = new URL(request.url);
  const userId = url.searchParams.get("userId");
  const username = url.searchParams.get("username");
  if (!userId && !username) return NextResponse.json({ error: "A profile user is required." }, { status: 400 });

  const user = userId
    ? await prisma.user.findUnique({
        where: { id: userId },
        select: { ...publicUserSelect, _count: { select: { followers: true, following: true } } },
      })
    : await prisma.user.findUnique({
        where: { username: username! },
        select: { ...publicUserSelect, _count: { select: { followers: true, following: true } } },
      });
  if (!user) return NextResponse.json({ error: "Profile not found." }, { status: 404 });

  return NextResponse.json({
    user: { ...user, createdAt: user.createdAt.toISOString() },
    followerCount: user._count.followers,
    followingCount: user._count.following,
    isCurrentUser: user.id === session.user.id,
  });
}

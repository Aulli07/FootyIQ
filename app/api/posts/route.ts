import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  createPostInDatabase,
  getPostsFromDatabase,
} from "@/features/posts/services/post-database";

export async function GET(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session)
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401 },
    );
  const url = new URL(request.url);
  const feed =
    url.searchParams.get("feed") === "following" ? "following" : "for-you";
  const authorId = url.searchParams.get("authorId") ?? undefined;
  const playerIds = url.searchParams
    .get("playerIds")
    ?.split(",")
    .filter(Boolean);
  const posts = await getPostsFromDatabase({
    currentUserId: session.user.id,
    feed: authorId || playerIds?.length ? undefined : feed,
    authorId,
    playerIds,
  });
  return NextResponse.json({ posts });
}

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session)
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401 },
    );
  const input: unknown = await request.json().catch(() => null);
  if (!isPostInput(input))
    return NextResponse.json({ error: "Invalid post." }, { status: 400 });
  try {
    const result = await createPostInDatabase(session.user.id, input);
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not create post.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

function isPostInput(
  value: unknown,
): value is {
  content: string;
  comparisonId?: string | null;
  comparisonStats?: Record<string, number[]>;
} {
  if (!value || typeof value !== "object") return false;
  const input = value as Record<string, unknown>;
  return (
    typeof input.content === "string" &&
    (input.comparisonId === undefined ||
      input.comparisonId === null ||
      typeof input.comparisonId === "string") &&
    (input.comparisonStats === undefined ||
      (typeof input.comparisonStats === "object" &&
        input.comparisonStats !== null &&
        !Array.isArray(input.comparisonStats)))
  );
}

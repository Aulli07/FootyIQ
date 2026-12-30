import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createPostComment } from "@/features/posts/services/post-database";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ postId: string }> },
) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session)
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401 },
    );
    
  const { postId } = await params;
  const body: unknown = await request.json().catch(() => null);
  const content =
    body && typeof body === "object"
      ? (body as Record<string, unknown>).content
      : null;
  if (typeof content !== "string")
    return NextResponse.json({ error: "Invalid comment." }, { status: 400 });
  try {
    const comment = await createPostComment(postId, session.user.id, content);
    return NextResponse.json({ comment }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not add comment.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

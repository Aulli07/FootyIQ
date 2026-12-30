import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getPostFromDatabase } from "@/features/posts/services/post-database";

export async function GET(_request: Request, { params }: { params: Promise<{ postId: string }> }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  const { postId } = await params;
  const result = await getPostFromDatabase(postId, session.user.id);
  return result
    ? NextResponse.json(result)
    : NextResponse.json({ error: "Post not found." }, { status: 404 });
}

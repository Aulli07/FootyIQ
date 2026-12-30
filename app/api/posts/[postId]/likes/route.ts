import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { togglePostLike } from "@/features/posts/services/post-database";

export async function POST(_request: Request, { params }: { params: Promise<{ postId: string }> }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  const { postId } = await params;
  try {
    const liked = await togglePostLike(postId, session.user.id);
    return NextResponse.json({ liked });
  } catch {
    return NextResponse.json({ error: "Could not update like." }, { status: 404 });
  }
}

"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import PageTitle from "@/shared/components/page-title";
import { syncPostsForPlayers } from "../services/posts-client";
import { PostDisplay } from "./post-display";
import type { PostType } from "../types/post";

export default function ViewMorePostsContent() {
  const searchParams = useSearchParams();
  const leftPlayerId = searchParams.get("leftPlayerId");
  const rightPlayerId = searchParams.get("rightPlayerId");
  const [posts, setPosts] = useState<PostType[]>([]);
  useEffect(() => {
    if (!leftPlayerId || !rightPlayerId) return;
    let active = true;
    void syncPostsForPlayers([leftPlayerId, rightPlayerId]).then((items) => {
      if (active) setPosts(items.map((item) => item.post));
    }).catch(() => { if (active) setPosts([]); });
    return () => { active = false; };
  }, [leftPlayerId, rightPlayerId]);
  if (!leftPlayerId || !rightPlayerId) return <span>Players not found</span>;
  return <div className="flex flex-col gap-5 px-3 pb-5 pt-5"><PageTitle title={`POSTS ON ${leftPlayerId.toUpperCase()} AND ${rightPlayerId.toUpperCase()}`} /><div className="mt-1 flex flex-col gap-4 px-4">{posts.map((post) => <PostDisplay key={post.id} post={post} />)}</div></div>;
}

"use client";

import { useEffect, useState } from "react";
import type { PostType } from "@/features/posts/types/post";
import { PostDisplay } from "@/features/posts/components/post-display";
import { poppins } from "@/app/font-icons/fonts";
import Link from "next/link";
import { syncPostsForPlayers } from "@/features/posts/services/posts-client";
import HomeTitleSection from "@/shared/components/section-title";

export default function ComparisonPostsSection({ leftPlayerId, rightPlayerId }: { leftPlayerId: string | null; rightPlayerId: string | null }) {
  const [posts, setPosts] = useState<PostType[]>([]);
  useEffect(() => {
    if (!leftPlayerId || !rightPlayerId) return;
    let active = true;
    void syncPostsForPlayers([leftPlayerId, rightPlayerId]).then((items) => {
      if (active) setPosts(items.map((item) => item.post));
    }).catch(() => { if (active) setPosts([]); });
    return () => { active = false; };
  }, [leftPlayerId, rightPlayerId]);
  if (!leftPlayerId || !rightPlayerId) return null;
  const fullPath = `/compare/${leftPlayerId}-vs-${rightPlayerId}`;
  return (
    <div className="mt-8 flex h-full w-full flex-col gap-4">
      <HomeTitleSection title="Posts" />
      {posts.length ? <div className="flex flex-col gap-4">{posts.slice(0, 3).map((post) => <PostDisplay key={post.id} post={post} />)}</div>
        : <p className={`${poppins.className} text-sm text-light-text-secondary dark:text-dark-text-secondary`}>No posts found for this comparison. Be the first to start the discussion!</p>}
      {posts.length > 3 && <Link href={{ pathname: `${fullPath}/view-more` }} className="flex items-center justify-end"><span className={`${poppins.className} mt-2 border-b text-sm font-semibold text-light-text-secondary dark:text-dark-text-secondary`}>View More Posts</span></Link>}
    </div>
  );
}

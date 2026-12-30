"use client";

import { useEffect, useState } from "react";
import { PostDisplay } from "@/features/posts/components/post-display";
import { syncPostsByAuthor } from "@/features/posts/services/posts-client";
import type { PostType } from "@/features/posts/types/post";

export function PersonalPosts({ id }: { id: string }) {
  const [posts, setPosts] = useState<PostType[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    void syncPostsByAuthor(id).then((rows) => {
      if (active) setPosts(rows.map((row) => row.post));
    }).catch(() => {
      if (active) setPosts([]);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [id]);
  if (loading) return <p className="py-5 text-sm text-light-text-muted">Loading posts…</p>;
  return <div className="flex flex-col gap-5">{posts.map((post) => <PostDisplay key={post.id} post={post} />)}</div>;
}

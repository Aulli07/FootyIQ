"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { poppins } from "@/app/font-icons/fonts";
import { postTabs } from "@/features/posts/selectors/post-tabs";
import type { PostType } from "@/features/posts/types/post";
import type { PostTabType } from "@/features/posts/types/post-tabs";
import { syncPostsFromDatabase } from "@/features/posts/services/posts-client";
import AddPost from "@/features/posts/components/add-post";
import Header from "@/shared/components/header";
import { PostDisplay } from "@/features/posts/components/post-display";

export default function PostsPage() {
  const [postTab, setPostTab] = useState<PostTabType["key"]>("for_you");
  const [forYouPosts, setForYouPosts] = useState<PostType[]>([]);
  const [followingPosts, setFollowingPosts] = useState<PostType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([syncPostsFromDatabase("for-you"), syncPostsFromDatabase("following")])
      .then(([forYou, following]) => {
        if (!active) return;
        setForYouPosts(forYou.map((entry) => entry.post));
        setFollowingPosts(following.map((entry) => entry.post));
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : "Could not load posts.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const posts = postTab === "for_you" ? forYouPosts : followingPosts;
  return (
    <main className="w-full px-6 pt-2 text-light-text-primary dark:text-dark-text-primary">
      <Header headerText="Posts" />
      <div className="flex w-full flex-row items-center justify-around border-b border-light-ui-border dark:border-white/40">
        {postTabs.map((tab) => (
          <button key={tab.key} type="button" className="relative cursor-pointer px-3 py-2 text-md font-medium tracking-wide" onClick={() => setPostTab(tab.key)}>
            <span className={`${poppins.className} text-sm text-light-text-secondary dark:text-dark-text-primary ${postTab === tab.key ? "font-semibold" : "font-medium"}`}>
              {tab.label}
              {postTab === tab.key && <motion.span layoutId="underline" className="absolute -bottom-0 left-0 right-0 h-1 rounded-full bg-emerald-400" />}
            </span>
          </button>
        ))}
      </div>
      <div className="relative w-full overflow-hidden">
        <AnimatePresence mode="wait">
          {loading ? <p className="py-8 text-center">Loading posts…</p>
            : error ? <p className="py-8 text-center text-red-500">{error}</p>
            : posts.length ? <div className="flex flex-col gap-4 py-4">{posts.map((post) => <PostDisplay key={post.id} post={post} />)}</div>
            : <p className="py-8 text-center">{postTab === "following" ? "Posts from people you follow will appear here." : "No posts yet."}</p>}
        </AnimatePresence>
      </div>
      <AddPost />
    </main>
  );
}

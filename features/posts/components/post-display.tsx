"use client";

import Image from "next/image";
import Link from "next/link";
import { poppins } from "@/app/font-icons/fonts";
import { PostTimeDesign } from "@/features/posts/components/post-time-design";
import { ComparisonImageCard } from "@/features/compare/components/comp-image-card";
import type { PostType } from "@/features/posts/types/post";

export function PostDisplay({ post }: { post: PostType }) {
  return (
    <Link
      href={`/posts/${post.id}`}
      className="relative flex w-full items-start justify-start gap-3 border-b py-1 pb-5 backdrop-blur dark:border-white/15"
    >
      <div className="relative h-13 w-13 shrink-0">
        <Image
          src={post.author.image ?? "/images/default-avatar.png"}
          alt={post.author.name}
          sizes="52px"
          fill
          className="rounded-full border border-emerald-700 object-cover shadow-md"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex h-6 items-center gap-5">
          <p
            className={`${poppins.className} text-md font-semibold tracking-wide text-light-text-primary dark:text-dark-text-primary`}
          >
            {post.author.name}
          </p>
          <PostTimeDesign post={post} />
        </div>
        <p
          className={`${poppins.className} whitespace-pre-line text-sm tracking-wide text-light-text-secondary dark:text-dark-text-secondary`}
        >
          {post.content}
        </p>
        {post.attachmentId && (
          <ComparisonImageCard
            comparisonId={post.attachmentId}
            compStats={post.comparisonStats ?? undefined}
          />
        )}
        <div className="mt-3 flex w-[90%] items-center justify-between text-sm text-light-text-muted dark:text-dark-text-muted">
          <span>♥ {post.counts.likeCount}</span>
          <span>Comments {post.counts.commentCount}</span>
          <span>Views {post.counts.viewCount}</span>
        </div>
      </div>
    </Link>
  );
}

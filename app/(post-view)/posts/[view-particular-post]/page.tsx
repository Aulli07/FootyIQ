"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { oswald, poppins } from "@/app/font-icons/fonts";
import PageTitle from "@/shared/components/page-title";
import { PostTimeDesign } from "@/features/posts/components/post-time-design";
import { postStatChips } from "@/features/posts/selectors/post-stat-chips";
import { fetchPostFromDatabase, toggleLikeInDatabase, uploadCommentToDatabase, uploadPostViewToDatabase, type PostWithComments } from "@/features/posts/services/posts-client";
import { ComparisonImageCard } from "@/features/compare/components/comp-image-card";
import { CommentDisplay } from "@/features/posts/components/comment-display";
import { NoCommentsDisplay } from "@/features/posts/components/no-comment-display";
import { NoPostDisplay } from "@/features/posts/components/no-post-display";
import { getQuickActionIcon } from "@/features/posts/utils/quick-actions";

export default function ParticularPost() {
  const params = useParams<{ "view-particular-post": string }>();
  const postId = params["view-particular-post"];
  const { theme, resolvedTheme } = useTheme();
  const isDark = (theme === "system" ? resolvedTheme : theme) === "dark";
  const [data, setData] = useState<PostWithComments | null>(null);
  const [mounted, setMounted] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [likePending, setLikePending] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    setMounted(true);
    let active = true;
    void fetchPostFromDatabase(postId).then((result) => {
      if (!active) return;
      setData(result);
      void uploadPostViewToDatabase(postId).catch(() => undefined);
    }).catch(() => { if (active) setLoadError(true); });
    return () => { active = false; };
  }, [postId]);

  if (loadError) return <NoPostDisplay />;
  if (!data) return <main className="px-4 py-8 text-center">Loading post…</main>;
  const { post, comments } = data;
  const statValues = { likes: post.counts.likeCount, comments: post.counts.commentCount, views: post.counts.viewCount };

  async function handleLike() {
    if (!data || likePending) return;
    setLikePending(true);
    const wasLiked = data.post.likedByCurrentUser;
    setData({ ...data, post: { ...data.post, likedByCurrentUser: !wasLiked, counts: { ...data.post.counts, likeCount: data.post.counts.likeCount + (wasLiked ? -1 : 1) } } });
    try {
      const liked = await toggleLikeInDatabase(post.id);
      setData((current) => current ? { ...current, post: { ...current.post, likedByCurrentUser: liked } } : current);
    } catch {
      setData(data);
    } finally { setLikePending(false); }
  }

  async function handleComment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = commentText.trim();
    if (!content || submitting) return;
    setSubmitting(true);
    try {
      const comment = await uploadCommentToDatabase(post.id, content);
      setData((current) => current ? { ...current, comments: [...current.comments, comment], post: { ...current.post, counts: { ...current.post.counts, commentCount: current.post.counts.commentCount + 1 } } } : current);
      setCommentText("");
    } finally { setSubmitting(false); }
  }

  if (!mounted) return null;
  return (
    <main className="relative overflow-y-auto px-4 text-light-text-primary dark:text-dark-text-primary md:px-6">
      <div className="mx-auto flex h-full max-w-3xl flex-col gap-1">
        <PageTitle title="POST" />
        <article className="flex h-auto w-full flex-col space-y-3 px-3 py-3 md:p-7">
          <div className="flex justify-start gap-4">
            <Image src={post.author.image ?? "/images/default-avatar.png"} alt={post.author.name} width={60} height={60} className="aspect-square rounded-full object-cover" />
            <div className="flex w-full justify-between">
              <div><p className={`${poppins.className} text-lg font-semibold`}>{post.author.name}</p><p className={`${poppins.className} text-sm text-light-text-muted dark:text-dark-text-muted`}>@{post.author.username}</p></div>
              <PostTimeDesign post={post} />
            </div>
          </div>
          <p className={`${poppins.className} whitespace-pre-line text-base leading-8 text-light-text-secondary dark:text-dark-text-secondary md:text-lg`}>{post.content}</p>
          {post.attachmentId && <ComparisonImageCard comparisonId={post.attachmentId} compStats={post.comparisonStats ?? undefined} />}
        </article>
        <div className="flex shrink-0 items-center gap-3 px-3 py-4">
          <div className="flex flex-wrap items-center gap-2 md:gap-3">{postStatChips.map((chip) => <p key={chip.label} className={`${poppins.className} flex items-center rounded-full border border-light-ui-border bg-light-background-card px-3 py-1 text-xs font-medium text-light-text-secondary dark:border-white/20 dark:bg-white/5 dark:text-dark-text-secondary`}>{statValues[chip.key as keyof typeof statValues]} {chip.label}</p>)}</div>
          <button type="button" onClick={handleLike} disabled={likePending} aria-label={post.likedByCurrentUser ? "Unlike post" : "Like post"} className="ml-auto flex items-center justify-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-light-text-secondary disabled:opacity-60 dark:text-dark-text-secondary">
            <Image src={getQuickActionIcon("like", mounted, isDark)} alt="Like" width={30} height={30} className={`object-cover ${post.likedByCurrentUser ? "bg-red-400" : ""}`} />
          </button>
        </div>
        <section className="relative mt-5 flex min-h-0 w-full flex-1 flex-col px-3 pb-24">
          <div className="flex items-center justify-between px-1 pb-3"><h2 className={`${oswald.className} text-md font-semibold`}>COMMENTS</h2><p className={`${poppins.className} text-xs text-light-text-muted dark:text-dark-text-muted`}>Join the conversation</p></div>
          <div className="mt-3 flex-1 space-y-3 pr-1">{comments.length ? comments.map((comment) => <CommentDisplay key={comment.id} comment={comment} />) : <NoCommentsDisplay mounted={mounted} isDark={isDark} />}</div>
          <form onSubmit={handleComment} className="fixed bottom-0 left-0 right-0 flex items-center gap-2 px-5 pb-7 pt-2 backdrop-blur">
            <input value={commentText} onChange={(event) => setCommentText(event.target.value)} placeholder="Add a comment" className="flex-1 rounded-full border border-light-ui-border bg-light-background-card px-4 py-2 text-sm text-light-text-primary outline-none dark:border-white/20 dark:bg-white/[0.03] dark:text-dark-text-primary" />
            <button type="submit" disabled={submitting} className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-medium text-white disabled:opacity-60">Post</button>
          </form>
        </section>
      </div>
    </main>
  );
}

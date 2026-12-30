import { useEffect, useState } from "react";
import { toast } from "sonner";
import { createPostKey } from "@/shared/utils/identity";
import { uploadPostToDatabase } from "../services/posts-client";
import type { PostInfoType, PostType } from "../types/post";

export function useUploadPost(shouldUpload: boolean, postInfo: PostInfoType) {
  const [currentPost, setCurrentPost] = useState<PostType | undefined>();

  useEffect(() => {
    if (!shouldUpload) return;
    let active = true;
    const content = postInfo.myPostRef.current?.value.trim() ?? "";
    if (!content) {
      postInfo.setShouldUpload(false);
      toast.error("Write something before posting.");
      return;
    }
    const comparisonId = postInfo.selectedComparisonData?.id;
    const key = createPostKey([content, comparisonId ?? "", JSON.stringify(postInfo.comparisonPostStats ?? {})]);
    if (postInfo.lastPostKeyRef.current === key) {
      postInfo.setShouldUpload(false);
      return;
    }

    void uploadPostToDatabase({ content, comparisonId, comparisonStats: postInfo.comparisonPostStats })
      .then(({ post }) => {
        if (!active) return;
        postInfo.lastPostKeyRef.current = key;
        if (postInfo.myPostRef.current) postInfo.myPostRef.current.value = "";
        setCurrentPost(post);
        toast.success("Post sent successfully.");
      })
      .catch((error: unknown) => {
        if (active) toast.error(error instanceof Error ? error.message : "Could not create post.");
      })
      .finally(() => {
        if (active) postInfo.setShouldUpload(false);
      });
    return () => { active = false; };
    // postInfo is assembled by the caller; the upload should run only on the submit transition.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldUpload]);

  return currentPost;
}

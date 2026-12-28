import { buildHashId, createPostKey } from "@/shared/utils/identity";
import { CommentUploadInput, CommentType } from "../types/comment";
import { manageCommentInStorage } from "./storage/post-comments-storage";



export function saveCommentFromUpload(newComment: CommentUploadInput) {
  if (!newComment.content.trim()) {
    return;
  }
  const commentId = createNewCommentId(newComment);
  const commentEntry = buildCommentEntry(commentId, newComment);
  return manageCommentInStorage(commentEntry);
}

function createNewCommentId(newComment: CommentUploadInput): string {
  const key = createPostKey([
    newComment.content,
    String(newComment.timestamp),
  ]);

  return buildHashId(key, "c-");
}

function buildCommentEntry(id: string, newComment: CommentUploadInput): CommentType {
  return {
    id,
    postId: newComment.postId,
    userId: newComment.userId,
    content: newComment.content.trim(),
    tags: [],
    createdAt: String(newComment.timestamp),
  };
}

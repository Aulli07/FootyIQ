import type { PostAuthor } from "./post";

/** Serialized PostComment row plus its database author. */
export type CommentType = {
  id: string;
  postId: string;
  authorId: string;
  author: PostAuthor;
  content: string;
  tags: string[];
  createdAt: string;
};

export type CommentMappedType = Record<string, CommentType>;
export type CommentsByPostId = Record<string, string[]>;
export type CommentUploadInput = { postId: string; content: string };

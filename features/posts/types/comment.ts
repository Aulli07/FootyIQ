import type { Dispatch, RefObject, SetStateAction } from "react";

/** Serializable comment record used by the current client-side store. */
export type CommentType = {
  id: string;
  postId: string;
  userId: string;
  content: string;
  tags: string[];
  /** Timestamp serialized as a string by the current local-store flow. */
  createdAt: string;
};

export type CommentMappedType = Record<string, CommentType>;
export type CommentsByPostId = Record<string, string[]>;


export type CommentUploadInput = {
  postId: string;
  content: string;
  timestamp: number;
  userId: string;
};

// Legacy input name.
// export type commentInputType = CommentUploadInput;

export type CommentInfoType = {
  shouldUpload: boolean;
  setShouldUpload: Dispatch<SetStateAction<boolean>>;
  myCommentRef: RefObject<HTMLInputElement | null>;
  lastCommentKeyRef: RefObject<string | null>;
  postId: string;
  userId: string;
  setUploadedComments: Dispatch<SetStateAction<CommentType[]>>;
};

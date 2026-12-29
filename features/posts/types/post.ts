import type { Dispatch, RefObject, SetStateAction } from "react";

import type { ComparisonStatKey } from "@/features/players/types/comparison-stat-options";
import type { ComparisonType } from "@/features/compare/types/comparison-main-type";
import type { compStatRecord } from "@/features/compare/types/comp-image-type";

/** Supported post formats. Keep in sync with the Prisma PostKind enum. */
export type PostKind = "post" | "comparison-post";

/** IDs are stored as strings in the client-side JSON store. */
export type PostReferences = {
  players: string[];
  clubs?: string[];
};

/** Serializable post record used by the current client-side store. */
export type PostType = {
  id: string;
  authorId: string;
  type: PostKind;
  content: string;
  /** At most one attachment; null means the post has no image. */
  attachmentId: string | null;
  references: PostReferences;
  tags: string[];
  /** Timestamp serialized as a string by the current local-store flow. */
  createdAt: string;
};

// Legacy alias; not used by the current post contract.
// export type PostReferencesType = PostReferences;
export type PostMappedType = Record<string, PostType>;

// export type CreatePostInput = {
//   content: string;
//   type?: PostKind;
//   comparisonId?: string | null;
//   comparisonStats?: Partial<Record<ComparisonStatKey, number[]>>;
//   authorId: string;
// };

/** Legacy form input retained while the upload flow uses its existing names. */
export type UploadPostInput = {
  postContent: string;
  compId?: string | null;
  compStats?: Partial<Record<ComparisonStatKey, number[]>>;
  authorId?: string;
};

export type UploadPostAttachmentInput = {
  id: string;
  postId?: string;
  comparisonId: string;
  stats?: Partial<Record<ComparisonStatKey, number[]>>;
};

export type PostInfoType = {
  shouldUpload: boolean;
  setShouldUpload: Dispatch<SetStateAction<boolean>>;
  selectedComparisonData: ComparisonType | null;
  comparisonPostStats: compStatRecord | undefined;
  myPostRef: RefObject<HTMLTextAreaElement | null>;
  lastPostKeyRef: RefObject<string | null>;
};

export type PostCountsType = {
  likeCount: number;
  commentCount: number;
  viewCount: number;
};

import type { Dispatch, RefObject, SetStateAction } from "react";
import type { ComparisonStatKey } from "@/features/players/types/comparison-stat-options";
import type { ComparisonType } from "@/features/compare/types/comparison-main-type";
import type { CompStatsForImageCardType } from "@/features/compare/types/comp-image-type";

/** Client-safe representation of the Prisma PostKind enum. */
export type PostKind = "post" | "comparison-post";

export type PostReferences = { players: string[]; clubs: string[] };
export type PostAuthor = { id: string; name: string; username: string; image: string | null };
export type PostCountsType = { likeCount: number; commentCount: number; viewCount: number };

/** A post row with database relations normalized for the UI. */
export type PostType = {
  id: string;
  authorId: string;
  author: PostAuthor;
  type: PostKind;
  content: string;
  /** Comparison ID, when this post attaches a comparison. */
  attachmentId: string | null;
  comparisonStats: CompStatsForImageCardType | null;
  references: PostReferences;
  tags: string[];
  createdAt: string;
  counts: PostCountsType;
  likedByCurrentUser: boolean;
};

export type PostMappedType = Record<string, PostType>;
export type UploadPostInput = {
  content: string;
  comparisonId?: string | null;
  comparisonStats?: Partial<Record<ComparisonStatKey, number[]>>;
};

export type PostInfoType = {
  shouldUpload: boolean;
  setShouldUpload: Dispatch<SetStateAction<boolean>>;
  selectedComparisonData: ComparisonType | null;
  comparisonPostStats: CompStatsForImageCardType | undefined;
  myPostRef: RefObject<HTMLTextAreaElement | null>;
  lastPostKeyRef: RefObject<string | null>;
};

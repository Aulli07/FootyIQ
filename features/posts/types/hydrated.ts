import type { CommentType } from "./comment";
import type { PostType } from "./post";

/** Database response shape used by post feed and detail screens. */
export type HydratedPostType = {
  post: PostType;
  comments: CommentType[];
};

export type HydratedPostsStoreType = Record<string, HydratedPostType>;

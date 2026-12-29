import type { PostType } from "./post";
import type { LikeType } from "./like";
import type { CommentType } from "./comment";
import type { ViewType } from "./view";
// import type { PostAttachmentType } from "./attachment";

/** ID-based lookup record used by the current client-side analytics store. */
export type PostAnalyticsType = {
  likeIds: string[];
  commentIds: string[];
  viewIds: string[];
  attachmentId: string | null;
};

export type PostAnalyticsStoreType = Record<string, PostAnalyticsType>;

/** Post plus its related records after the store's ID lookups are resolved. */
export type HydratedPostType = {
  post: PostType;
  analytics: PostAnalyticsType;
  likes: LikeType[];
  comments: CommentType[];
  views: ViewType[];
  // attachments: PostAttachmentType;
};

export type HydratedPostsStoreType = Record<string, HydratedPostType>;

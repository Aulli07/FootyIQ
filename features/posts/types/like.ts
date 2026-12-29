/** A user's reaction to a post. */
export type LikeType = {
  id: string;
  postId: string;
  userId: string;
  createdAt: string;
};

export type LikeMappedType = Record<string, LikeType>;
export type LikesByPostId = Record<string, string[]>;
// Legacy alias.
// export type LikesByPostIdType = LikesByPostId;

/** One post view event. Multiple views by a user may be recorded over time. */
export type ViewType = {
  id: string;
  postId: string;
  userId: string;
  createdAt: string;
};

export type ViewMappedType = Record<string, ViewType>;
export type ViewsByPostId = Record<string, string[]>;
// Legacy alias.
// export type ViewsByPostIdType = ViewsByPostId;

import * as api from '../api/posts.api';

export const getPostsPage = async ({ pageParam = 1 }) => {
  return api.fetchPostsPageApi({ pageParam, pageSize: 10 });
};

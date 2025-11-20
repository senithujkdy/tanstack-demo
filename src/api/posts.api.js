import { postsDB } from './db';
const wait = (ms) => new Promise(r => setTimeout(r, ms));

// Cursor-style page fetch: pageParam = { page }
export const fetchPostsPageApi = async ({ pageParam = 1, pageSize = 10 }) => {
  await wait(600);
  const start = (pageParam - 1) * pageSize;
  const pageItems = postsDB.slice(start, start + pageSize);
  const hasMore = start + pageSize < postsDB.length;
  return {
    items: pageItems,
    nextPage: hasMore ? pageParam + 1 : undefined,
  };
};

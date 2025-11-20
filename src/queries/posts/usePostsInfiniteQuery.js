import { useInfiniteQuery } from '@tanstack/react-query';
import { getPostsPage } from '../../services/posts.service';
import { postsKeys } from './posts.keys';

export const usePostsInfiniteQuery = () => {
  return useInfiniteQuery({
    queryKey: postsKeys.infinite(),
    queryFn: ({ pageParam = 1 }) => getPostsPage({ pageParam }),
    getNextPageParam: (lastPage) => lastPage.nextPage,
    // optional: keep previous pages cached while fetching next
    keepPreviousData: true,
  });
};

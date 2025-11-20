import React from 'react';
import { usePostsInfiniteQuery } from '../queries/posts/usePostsInfiniteQuery';

export default function PostsList() {
  const q = usePostsInfiniteQuery();

  if (q.isLoading) return <div>Loading posts...</div>;
  if (q.isError) return <div>Error loading posts</div>;

  return (
    <div>
      <h2>Posts</h2>
      <div>
        {q.data.pages.map((page, i) => (
          <div key={i}>
            {page.items.map(p => <div key={p.id}>{p.title}</div>)}
          </div>
        ))}
      </div>

      <div className="mt-4">
        <button
          onClick={() => q.fetchNextPage()}
          disabled={!q.hasNextPage || q.isFetchingNextPage}
        >
          {q.isFetchingNextPage ? 'Loading more...' : q.hasNextPage ? 'Load more' : 'No more'}
        </button>
      </div>
    </div>
  );
}

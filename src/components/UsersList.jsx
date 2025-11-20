import React from 'react';
import { useUsersQuery } from '../queries/users/useUsersQuery';
import { usePostsInfiniteQuery } from '../queries/posts/usePostsInfiniteQuery';

export default function UsersList() {
  const usersQ = useUsersQuery();                     // parallel
  const postsQ = usePostsInfiniteQuery();             // parallel

  if (usersQ.isLoading || postsQ.isLoading) return <div>Loading...</div>;
  if (usersQ.isError) return <div>Error loading users</div>;

  return (
    <div>
      <h2>Users ({usersQ.data.length})</h2>
      <ul>
        {usersQ.data.map(u => <li key={u.id}>{u.name} #{u.id}</li>)}
      </ul>

      <h3 className="mt-6">Posts (first page)</h3>
      <ul>
        {(postsQ.data?.pages?.[0]?.items || []).map(p => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </div>
  );
}

import React from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { usersKeys } from '../queries/users/users.keys';
import { getUserById } from '../services/users.service';

export default function PrefetchButton({ userId }) {
  const qc = useQueryClient();

  const handlePrefetch = async () => {
    await qc.prefetchQuery({
      queryKey: usersKeys.detail(userId),
      queryFn: () => getUserById(userId),
      staleTime: 1000 * 60, // keep it fresh a bit
    });
    alert('Prefetched!');
  };

  return <button onClick={handlePrefetch}>Prefetch user {userId}</button>;
}

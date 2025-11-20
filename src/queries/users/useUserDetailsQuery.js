import { useQuery } from '@tanstack/react-query';
import { getUserById } from '../../services/users.service';
import { usersKeys } from './users.keys';

export const useUserDetailsQuery = (userId) => {
  return useQuery({
    queryKey: usersKeys.detail(userId),
    queryFn: () => getUserById(userId),
    enabled: !!userId, // dependent: only when id exists
  });
};

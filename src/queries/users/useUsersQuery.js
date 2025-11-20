import { useQuery } from '@tanstack/react-query';
import { getUsers } from '../../services/users.service';
import { usersKeys } from './users.keys';

export const useUsersQuery = () => {
  return useQuery({
    queryKey: usersKeys.lists(),
    queryFn: getUsers,
    // keepPreviousData useful when paginating; here for demo
    keepPreviousData: true,
  });
};

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createUser } from '../../services/users.service';
import { usersKeys } from './users.keys';

export const useAddUserMutation = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (name) => createUser(name),
    // Optimistic update flow:
    onMutate: async (name) => {
      await qc.cancelQueries({ queryKey: usersKeys.lists() });
      const previous = qc.getQueryData(usersKeys.lists());
      // create optimistic user (temporary id)
      const optimistic = { id: `tmp-${Date.now()}`, name };
      qc.setQueryData(usersKeys.lists(), (old = []) => [...old, optimistic]);
      return { previous };
    },
    onError: (err, variables, context) => {
      // rollback
      if (context?.previous) {
        qc.setQueryData(usersKeys.lists(), context.previous);
      }
    },
    onSettled: () => {
      // re-sync with server
      qc.invalidateQueries({ queryKey: usersKeys.lists() });
    },
  });
};

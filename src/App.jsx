import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { fetchUsers, addUser } from './api';

function App() {
  const [newName, setNewName] = useState('');
  const queryClient = useQueryClient();

  // FETCH: Get users
  const { data, isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers
  });

  // MUTATE: Add user
  const mutation = useMutation({
    mutationFn: addUser,
    onSuccess: () => {
      // Refetch users after adding
      queryClient.invalidateQueries({ queryKey: ['users'] });
    }
  });

  if (isLoading) return <div className="p-8">Loading...</div>;
  if (error) return <div className="p-8 text-red-600">Error!</div>;

  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Users</h1>
      
      <ul className="space-y-2 mb-6">
        {data.map(user => (
          <li key={user.id} className="p-3 bg-blue-50 rounded">
            {user.name}
          </li>
        ))}
      </ul>

      <div className="flex gap-2">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New user name"
          className="flex-1 px-3 py-2 border rounded"
        />
        <button
          onClick={() => {
            mutation.mutate(newName);
            setNewName('');
          }}
          disabled={mutation.isPending}
          className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-400"
        >
          {mutation.isPending ? 'Adding...' : 'Add'}
        </button>
      </div>
    </div>
  );
}

export default App;
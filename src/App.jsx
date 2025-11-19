import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { fetchUsers, addUser } from './api';

function App() {
  const [newName, setNewName] = useState('');
  const queryClient = useQueryClient();

  // FETCH users
  const { data, isLoading, error, dataUpdatedAt } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers
  });

  // ADD user
  const mutation = useMutation({
    mutationFn: addUser,
    onSuccess: (newUser) => {
      console.log('🔄 Invalidating cache to refetch...');
      queryClient.invalidateQueries({ queryKey: ['users'] });
    }
  });

  const handleAdd = () => {
    if (!newName.trim()) return;
    mutation.mutate(newName);
    setNewName('');
  };

  if (isLoading) return <div className="p-8">⏳ Loading...</div>;
  if (error) return <div className="p-8 text-red-600">❌ Error!</div>;

  return (
    <div className="p-8 max-w-md mx-auto">
      {/* Info Box */}
      <div className="mb-4 p-4 bg-gray-100 rounded text-sm">
        <h3 className="font-bold mb-2">🔍 React Query Info:</h3>
        <p>Last updated: {new Date(dataUpdatedAt).toLocaleTimeString()}</p>
        <p>Total users: {data?.length || 0}</p>
        <p className="text-blue-600">👉 Open DevTools (bottom-right icon)</p>
      </div>

      <h1 className="text-2xl font-bold mb-4">Users</h1>
      
      {/* Users List */}
      <ul className="space-y-2 mb-6">
        {data?.map(user => (
          <li key={user.id} className="p-3 bg-blue-50 rounded flex justify-between">
            <span className="font-medium">{user.name}</span>
            <span className="text-gray-500 text-sm">#{user.id}</span>
          </li>
        ))}
      </ul>

      {/* Add User Form */}
      <div className="flex gap-2">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="Enter name and press Enter"
          className="flex-1 px-3 py-2 border rounded"
        />
        <button
          onClick={handleAdd}
          disabled={mutation.isPending || !newName.trim()}
          className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-400 hover:bg-blue-700"
        >
          {mutation.isPending ? '⏳ Adding...' : '➕ Add'}
        </button>
      </div>

      {mutation.isError && (
        <p className="mt-2 text-red-600">❌ Error adding user!</p>
      )}

      {/* Testing Guide */}
      <div className="mt-6 p-4 bg-yellow-50 rounded text-sm border border-yellow-200">
        <h3 className="font-bold mb-2">🧪 Test These Behaviors:</h3>
        <ol className="list-decimal list-inside space-y-1">
          <li>Add a user → Check browser console logs</li>
          <li>Switch tabs for 6+ seconds → Come back (auto-refetch!)</li>
          <li>Click DevTools icon → See cache status</li>
          <li>Wait 5 seconds → Data becomes "stale"</li>
        </ol>
      </div>
    </div>
  );
}

export default App;
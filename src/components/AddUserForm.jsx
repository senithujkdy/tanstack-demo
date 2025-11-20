import React, { useState } from 'react';
import { useAddUserMutation } from '../queries/users/useAddUserMutation';

export default function AddUserForm() {
  const [name, setName] = useState('');
  const addUser = useAddUserMutation();

  const submit = () => {
    if (!name.trim()) return;
    addUser.mutate(name);
    setName('');
  };

  return (
    <div className="mb-4">
      <input value={name} onChange={e => setName(e.target.value)} placeholder="New user name" />
      <button onClick={submit} disabled={addUser.isPending}>
        {addUser.isPending ? 'Adding...' : 'Add User'}
      </button>
      {addUser.isError && <div className="text-red-600">Error adding user</div>}
    </div>
  );
}

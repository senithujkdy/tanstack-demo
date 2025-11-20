import React, { useState } from 'react';
import { useUserDetailsQuery } from '../queries/users/useUserDetailsQuery';
import { useUsersQuery } from '../queries/users/useUsersQuery';

export default function DependentData() {
  const { data: users } = useUsersQuery();
  const [selected, setSelected] = useState(users?.[0]?.id ?? null);
  const userDetailQ = useUserDetailsQuery(selected);

  return (
    <div>
      <h2>Dependent Query Demo</h2>
      <select value={selected ?? ''} onChange={e => setSelected(e.target.value)}>
        <option value="">— select user —</option>
        {users?.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
      </select>

      {userDetailQ.isLoading && <div>Loading details...</div>}
      {userDetailQ.data && <div className="mt-2">Details: {JSON.stringify(userDetailQ.data)}</div>}
    </div>
  );
}

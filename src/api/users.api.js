import { usersDB } from './db';

// simulate network latency
const wait = (ms) => new Promise(r => setTimeout(r, ms));

export const fetchUsersApi = async () => {
  await wait(700);
  // return a shallow copy
  return [...usersDB];
};

export const addUserApi = async (name) => {
  await wait(500);
  const newUser = { id: Date.now(), name };
  usersDB.push(newUser);
  return newUser;
};

export const fetchUserByIdApi = async (id) => {
  await wait(400);
  return usersDB.find(u => u.id === Number(id)) ?? null;
};



/**
 * 
 * What Happens Behind the Scenes:

Component mounts
useQuery sees queryKey: ['users']
Checks cache → Not found
Automatically runs fetchUsers()
Updates state automatically
Re-renders with data

No useEffect needed! 🚀
 */


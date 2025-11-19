// In-memory "database" to simulate real backend
let usersDB = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' }
];

export const fetchUsers = async () => {
  console.log('🔄 Fetching users...');
  await new Promise(resolve => setTimeout(resolve, 1000));
  console.log('✅ Users fetched:', usersDB);
  return [...usersDB]; // Return a copy
};

export const addUser = async (name) => {
  console.log('➕ Adding user:', name);
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const newUser = { id: Date.now(), name };
  usersDB.push(newUser); // Add to "database"
  
  console.log('✅ User added:', newUser);
  console.log('📊 Current DB:', usersDB);
  
  return newUser;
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


export const fetchUsers = async () => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' }
  ];
};

export const addUser = async (name) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return { id: Date.now(), name };
};

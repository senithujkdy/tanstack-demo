import * as api from '../api/users.api';

export const getUsers = async () => {
  const res = await api.fetchUsersApi();
  // Potential transforms can happen here
  return res;
};

export const createUser = async (name) => {
  if (!name || !name.trim()) throw new Error('Name required');
  const res = await api.addUserApi(name.trim());
  return res;
};

export const getUserById = async (id) => {
  const res = await api.fetchUserByIdApi(id);
  if (!res) throw new Error('User not found');
  return res;
};

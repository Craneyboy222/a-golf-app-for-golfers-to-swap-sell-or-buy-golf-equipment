import axios from 'axios';

export const loginUser = async ({ email, password }: { email: string, password: string }) => {
  const response = await axios.post('/api/users/login', { email, password });
  return response.data;
};
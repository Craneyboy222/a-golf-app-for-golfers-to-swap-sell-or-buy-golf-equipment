import axios from 'axios';

export const registerUser = async ({ username, email, password }: { username: string, email: string, password: string }) => {
  const response = await axios.post('/api/users/register', { username, email, password });
  return response.data;
};

export const fetchUserProfile = async () => {
  const response = await axios.get('/api/users/me');
  return response.data;
};

export const fetchUserDashboard = async () => {
  const response = await axios.get('/api/users/dashboard');
  return response.data;
};
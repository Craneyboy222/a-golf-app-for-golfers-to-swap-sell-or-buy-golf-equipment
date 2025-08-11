import { useState, useEffect } from 'react';
import axios from 'axios';

interface User {
  id: number;
  username: string;
  email: string;
  profile_picture?: string;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

export const useAuth = () => {
  const [state, setState] = useState<AuthState>({ user: null, loading: false, error: null });

  const login = async (username: string, password: string) => {
    setState({ ...state, loading: true });
    try {
      const response = await axios.post('/api/users/login', { username, password });
      setState({ user: response.data.user, loading: false, error: null });
    } catch (error) {
      setState({ user: null, loading: false, error: error.message });
    }
  };

  const logout = () => {
    setState({ user: null, loading: false, error: null });
  };

  return { ...state, login, logout };
};
import { useState, useEffect } from 'react';
import axios, { AxiosRequestConfig } from 'axios';

interface ApiResponse<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export const useApi = <T>(url: string, config?: AxiosRequestConfig): ApiResponse<T> => {
  const [response, setResponse] = useState<ApiResponse<T>>({ data: null, loading: true, error: null });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await axios.get<T>(url, config);
        setResponse({ data: result.data, loading: false, error: null });
      } catch (error) {
        setResponse({ data: null, loading: false, error: error.message });
      }
    };
    fetchData();
  }, [url, config]);

  return response;
};
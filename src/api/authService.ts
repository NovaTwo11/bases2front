import { apiClient } from './apiService';

interface LoginResponse {
  user: { id: string; nombre: string; email: string; rol: 'student' | 'teacher' | 'admin' };
  token: string;
}

export const authService = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/auth/login', { email, password });
    return response.data;
  },

  logout: async () => {
    await apiClient.post('/auth/logout');
  },
};

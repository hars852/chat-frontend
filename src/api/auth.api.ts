import { apiClient } from './axios'
export const authApi = {
  login: (data: unknown) => apiClient.post('/auth/login', data),
  register: (data: unknown) => apiClient.post('/auth/register', data),
  forgotPassword: (data: { email: string }) => apiClient.post('/auth/forgot-password', data),
  resetPassword: (data: { token: string; password: string; confirmPassword: string }) => apiClient.post('/auth/reset-password', data),
  refresh: () => apiClient.post('/auth/refresh-token', {}),
  me: () => apiClient.get('/auth/me'),
  logout: () => apiClient.post('/auth/logout', {}),
}

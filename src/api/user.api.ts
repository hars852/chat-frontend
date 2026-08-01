import { apiClient } from './axios'
export const userApi = { me: () => apiClient.get('/users/me'), update: (data: unknown) => apiClient.patch('/users/me', data) }

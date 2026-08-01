import { apiClient } from './axios'
export const chatApi = { list: () => apiClient.get('/chats'), get: (id: string) => apiClient.get(`/chats/${id}`) }

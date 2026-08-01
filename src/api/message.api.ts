import { apiClient } from './axios'
export const messageApi = { list: (chatId: string) => apiClient.get(`/messages/chat/${chatId}`), send: (data: unknown) => apiClient.post('/messages', data) }

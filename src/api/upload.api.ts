import { apiClient } from './axios'
export const uploadApi = { file: (data: FormData) => apiClient.post('/upload/file', data, { headers: { 'Content-Type': 'multipart/form-data' } }) }

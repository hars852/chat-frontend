import axios from 'axios'
import { env } from '../config/env'
import { token } from '../utils/token'

export const apiClient = axios.create({ baseURL: env.apiUrl, withCredentials: true, headers: { 'Content-Type': 'application/json' } })
apiClient.interceptors.request.use((config) => { const value = token.get(); if (value) config.headers.Authorization = `Bearer ${value}`; return config })
let refreshPromise: Promise<string> | null = null
apiClient.interceptors.response.use((response) => response, async (error) => {
  const request = error.config as (typeof error.config & { _retry?: boolean }) | undefined
  if (!request || error.response?.status !== 401 || request._retry || request.url?.includes('/auth/refresh-token')) return Promise.reject(error)
  request._retry = true
  try {
    refreshPromise ??= apiClient.post('/auth/refresh-token', {}).then((response) => response.data.data.accessToken as string).finally(() => { refreshPromise = null })
    const accessToken = await refreshPromise
    token.set(accessToken)
    request.headers.Authorization = `Bearer ${accessToken}`
    return apiClient(request)
  } catch (refreshError) { token.clear(); return Promise.reject(refreshError) }
})

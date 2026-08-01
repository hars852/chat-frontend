import { storage } from './storage'
const key = 'access_token'
export const token = { get: () => storage.get(key), set: (value: string) => storage.set(key, value), clear: () => storage.remove(key) }

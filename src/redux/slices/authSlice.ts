import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AxiosError } from 'axios'
import { authApi } from '../../api/auth.api'
import type { AuthResponse, AuthState, User } from '../../types/auth'
import { token } from '../../utils/token'

const messageOf = (error: unknown) => (error as AxiosError<{ message?: string }>).response?.data?.message ?? 'Something went wrong. Please try again.'
const session = (data: AuthResponse) => ({ user: data.user, accessToken: data.accessToken })
export const login = createAsyncThunk('auth/login', async (body: { identifier: string; password: string; rememberMe: boolean }, { rejectWithValue }) => {
  try { return { ...session((await authApi.login(body)).data.data), rememberMe: body.rememberMe } } catch (error) { return rejectWithValue(messageOf(error)) }
})
export const register = createAsyncThunk('auth/register', async (body: Record<string, unknown>, { rejectWithValue }) => {
  try { return session((await authApi.register(body)).data.data) } catch (error) { return rejectWithValue(messageOf(error)) }
})
export const restoreSession = createAsyncThunk('auth/restore', async (_, { rejectWithValue }) => {
  try {
    const stored = token.get()
    // If we have a token, check if it is still valid (not expired)
    if (stored) {
      try {
        const { exp } = JSON.parse(atob(stored.split('.')[1])) as { exp: number }
        const isValid = exp * 1000 > Date.now() + 10_000 // 10s buffer
        if (isValid) {
          // Token still valid — just fetch the user profile directly
          const user = (await authApi.me()).data.data as User
          return { user, accessToken: stored }
        }
      } catch {
        // Malformed token — fall through to refresh
      }
    }
    // Token missing or expired — use httpOnly refresh cookie to get a new token
    const accessToken = (await authApi.refresh()).data.data.accessToken as string
    token.set(accessToken)
    const user = (await authApi.me()).data.data as User
    return { user, accessToken }
  } catch (error) {
    token.clear()
    return rejectWithValue(messageOf(error))
  }
})
export const logout = createAsyncThunk('auth/logout', async (_, { rejectWithValue }) => { try { await authApi.logout() } catch (error) { return rejectWithValue(messageOf(error)) } })
const initialState: AuthState = { user: null, accessToken: token.get(), isAuthenticated: Boolean(token.get()), isLoading: false, error: null, initialized: false }
const slice = createSlice({ name: 'auth', initialState, reducers: {
  setSession: (state, action: PayloadAction<AuthResponse>) => { Object.assign(state, action.payload, { isAuthenticated: true, error: null }) },
  clearSession: () => ({ ...initialState, accessToken: null, isAuthenticated: false, initialized: true }),
  clearAuthError: (state) => { state.error = null },
}, extraReducers: (builder) => builder
  .addCase(login.fulfilled, (state, action) => { token.set(action.payload.accessToken); Object.assign(state, action.payload, { isAuthenticated: true, isLoading: false, initialized: true }) })
  .addCase(register.fulfilled, (state, action) => { token.set(action.payload.accessToken); Object.assign(state, action.payload, { isAuthenticated: true, isLoading: false, initialized: true }) })
  .addCase(restoreSession.fulfilled, (state, action) => { Object.assign(state, action.payload, { isAuthenticated: true, isLoading: false, initialized: true }) })
  .addCase(logout.fulfilled, () => { token.clear(); return { ...initialState, initialized: true } })
  .addMatcher((action) => action.type.startsWith('auth/') && action.type.endsWith('/pending'), (state) => { state.isLoading = true; state.error = null })
  .addMatcher((action): action is { type: string; payload?: unknown } => action.type.startsWith('auth/') && action.type.endsWith('/rejected'), (state, action) => { state.isLoading = false; state.error = (action.payload as string) ?? 'Request failed'; state.initialized = true })
})
export const { setSession, clearSession, clearAuthError } = slice.actions
export default slice.reducer

export interface User { id: string; firstName: string; lastName: string; username: string; email: string; phone?: string; profileImage?: string | null; role: string }
export interface AuthState { user: User | null; accessToken: string | null; isAuthenticated: boolean; isLoading: boolean; error: string | null; initialized: boolean }
export interface AuthResponse { user: User; accessToken: string }

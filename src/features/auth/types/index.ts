/**
 * ============================================================
 * features/auth/types/index.ts — Auth Feature Types
 * ============================================================
 * Kegunaan folder `features/<feature>/types/`:
 *   Menyimpan TypeScript types yang KHUSUS untuk fitur ini.
 *   Type di sini TIDAK di-share ke fitur lain.
 *
 * Contoh: LoginCredentials, AuthUser, AuthState
 * ============================================================
 */

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
  confirmPassword: string
}

export interface AuthUser {
  id: string
  name: string
  email: string
  role: string
  avatarUrl?: string
}

export interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean
}

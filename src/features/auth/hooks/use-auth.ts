/**
 * ============================================================
 * features/auth/hooks/use-auth.ts — Auth Custom Hook
 * ============================================================
 * Kegunaan folder `features/<feature>/hooks/`:
 *   Menyimpan custom React hooks yang KHUSUS untuk fitur ini.
 *
 * Perbedaan dengan shared/hooks/:
 *   - shared/hooks/   → hook generik (useLocalStorage, useDebounce)
 *   - features/hooks/ → hook spesifik fitur (useAuth, useLogin)
 *
 * Hook fitur biasanya menggunakan TanStack Query (useQuery,
 * useMutation) untuk state management.
 * ============================================================
 */
import { useState, useCallback } from 'react'
import type { AuthUser, AuthState } from '../types'

/**
 * Hook untuk mengakses status autentikasi.
 *
 * @example
 * const { user, isAuthenticated, login, logout } = useAuth()
 */
export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
  })

  const login = useCallback(async (email: string, _password: string) => {
    setAuthState((prev) => ({ ...prev, isLoading: true }))

    // Simulasi API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const mockUser: AuthUser = {
      id: '1',
      name: 'John Doe',
      email,
      role: 'admin',
    }

    setAuthState({
      user: mockUser,
      isAuthenticated: true,
      isLoading: false,
    })

    return mockUser
  }, [])

  const logout = useCallback(() => {
    setAuthState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    })
  }, [])

  return {
    ...authState,
    login,
    logout,
  }
}

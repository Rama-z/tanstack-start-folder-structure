/**
 * ============================================================
 * features/auth/services/auth.service.ts — Auth API Service
 * ============================================================
 * Kegunaan folder `features/<feature>/services/`:
 *   Menyimpan fungsi-fungsi yang berkomunikasi dengan
 *   API/backend terkait fitur ini.
 *
 * Service layer bertugas:
 *   - Memanggil API endpoints
 *   - Transform data dari API ke format yang dibutuhkan
 *   - Handle error dari API
 *
 * Service TIDAK mengandung React code.
 * ============================================================
 */
import { apiClient } from '~/lib/api/client'
import type { LoginCredentials, AuthUser } from '../types'

/**
 * Login — kirim credentials ke API, terima token + user data
 */
export async function loginUser(credentials: LoginCredentials): Promise<AuthUser> {
  const response = await apiClient.post<{ user: AuthUser; token: string }>(
    '/auth/login',
    credentials,
  )
  // Simpan token (di production, pakai httpOnly cookie)
  localStorage.setItem('auth_token', response.token)
  return response.user
}

/**
 * Logout — hapus session dan token
 */
export async function logoutUser(): Promise<void> {
  await apiClient.post('/auth/logout', {})
  localStorage.removeItem('auth_token')
}

/**
 * Get current user — ambil data user yang sedang login
 */
export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    const response = await apiClient.get<{ user: AuthUser }>('/auth/me')
    return response.user
  } catch {
    return null
  }
}

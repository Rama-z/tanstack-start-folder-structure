/**
 * ============================================================
 * lib/auth.ts — Auth Helpers
 * ============================================================
 * Kegunaan file ini:
 *   Utility functions terkait autentikasi yang dipakai
 *   di banyak tempat (routes, middleware, services).
 *
 * Contoh:
 *   - getAuthToken()  → ambil token dari storage
 *   - isTokenExpired()→ cek apakah token expired
 *   - parseJwt()      → decode JWT payload
 * ============================================================
 */

/** Ambil auth token dari localStorage */
export function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('auth_token')
}

/** Cek apakah user sudah login (punya token) */
export function isAuthenticated(): boolean {
  return !!getAuthToken()
}

/** Parse JWT payload (tanpa verifikasi signature) */
export function parseJwt(token: string): Record<string, unknown> | null {
  try {
    const base64Url = token.split('.')[1]
    if (!base64Url) return null
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join(''),
    )
    return JSON.parse(jsonPayload)
  } catch {
    return null
  }
}

/** Cek apakah JWT token sudah expired */
export function isTokenExpired(token: string): boolean {
  const payload = parseJwt(token)
  if (!payload || typeof payload.exp !== 'number') return true
  return Date.now() >= payload.exp * 1000
}

/**
 * ============================================================
 * app/routes/index.ts — Route Definitions Export
 * ============================================================
 * Kegunaan folder `app/routes/`:
 *   Menyimpan konfigurasi tambahan terkait routing,
 *   seperti:
 *   - Route guards / middleware
 *   - Route metadata
 *   - Navigation helpers
 *
 * CATATAN: File-based routes tetap di `src/routes/`.
 * Folder ini untuk konfigurasi routing tambahan.
 * ============================================================
 */

/** Daftar route path yang digunakan di navigasi */
export const ROUTE_PATHS = {
  home: '/',
  dashboard: '/dashboard',
  about: '/about',
  login: '/login',
  register: '/register',
} as const

/** Helper untuk mendapatkan label dari route */
export const ROUTE_LABELS: Record<string, string> = {
  '/': 'Home',
  '/dashboard': 'Dashboard',
  '/about': 'About',
  '/login': 'Login',
  '/register': 'Register',
}

export type RoutePath = (typeof ROUTE_PATHS)[keyof typeof ROUTE_PATHS]

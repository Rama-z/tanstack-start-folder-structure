/**
 * ============================================================
 * shared/constants/index.ts — Global Constants
 * ============================================================
 * Kegunaan folder `shared/constants/`:
 *   Menyimpan konstanta global yang dipakai di banyak
 *   tempat di aplikasi.
 *
 * Contoh:
 *   - STATUS values (active, inactive, pending)
 *   - ROLES (admin, editor, viewer)
 *   - API endpoints
 *   - Pagination defaults
 *
 * Perbedaan dengan app/config/:
 *   - constants/ → nilai tetap yang tidak berubah
 *   - config/    → konfigurasi yang bisa beda per environment
 * ============================================================
 */

/** Status umum yang dipakai di banyak entity */
export const STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  PENDING: 'pending',
  SUSPENDED: 'suspended',
} as const

/** Role user dalam sistem */
export const USER_ROLES = {
  ADMIN: 'admin',
  EDITOR: 'editor',
  VIEWER: 'viewer',
} as const

/** Pagination defaults */
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
} as const

/** Local storage keys */
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  THEME: 'app_theme',
  LANGUAGE: 'app_language',
} as const

export type Status = (typeof STATUS)[keyof typeof STATUS]
export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES]

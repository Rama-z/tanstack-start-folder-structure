/**
 * ============================================================
 * app/config/app.config.ts — Application Configuration
 * ============================================================
 * Kegunaan folder `app/config/`:
 *   Menyimpan konfigurasi global aplikasi seperti:
 *   - Nama aplikasi
 *   - Versi
 *   - Feature flags
 *   - Environment-specific settings
 *
 * Ini adalah "single source of truth" untuk setting
 * yang dipakai di banyak tempat.
 * ============================================================
 */

export const APP_CONFIG = {
  /** Nama aplikasi */
  name: 'TanStack FSD App',

  /** Versi aplikasi */
  version: '1.0.0',

  /** Base URL untuk API */
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',

  /** Jumlah item per halaman (pagination default) */
  defaultPageSize: 10,

  /** Feature flags */
  features: {
    enableDarkMode: true,
    enableNotifications: false,
    enablePayments: true,
  },
} as const

export type AppConfig = typeof APP_CONFIG

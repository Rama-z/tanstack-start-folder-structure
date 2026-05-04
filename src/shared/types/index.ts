/**
 * ============================================================
 * shared/types/index.ts — Shared Type Definitions
 * ============================================================
 * Kegunaan folder `shared/types/`:
 *   Menyimpan TypeScript type/interface yang digunakan
 *   secara GLOBAL di seluruh aplikasi.
 *
 * Contoh:
 *   - ApiResponse<T>    → generic response dari API
 *   - PaginatedList<T>  → response dengan pagination
 *   - SelectOption      → option untuk dropdown
 *
 * Jika type hanya dipakai di satu fitur, taruh di
 * features/<feature>/types/ saja.
 * ============================================================
 */

/** Generic API response wrapper */
export interface ApiResponse<T> {
  data: T
  message: string
  success: boolean
}

/** Paginated list response dari API */
export interface PaginatedList<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

/** Option untuk dropdown/select */
export interface SelectOption {
  label: string
  value: string
}

/** Generic ID type */
export type ID = string | number

/** Nullable helper */
export type Nullable<T> = T | null

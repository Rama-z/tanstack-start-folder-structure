/**
 * ============================================================
 * shared/utils/format.ts — Formatting Utilities
 * ============================================================
 * Kegunaan folder `shared/utils/`:
 *   Menyimpan pure utility functions yang bisa dipakai
 *   di mana saja. Fungsi di sini TIDAK mengandung React
 *   atau side effects.
 *
 * Contoh:
 *   - formatCurrency  → format angka jadi mata uang
 *   - formatDate      → format tanggal
 *   - slugify         → ubah string jadi slug URL
 *   - cn              → merge className (jika pakai Tailwind)
 *
 * Perbedaan dengan hooks:
 *   - utils/  → pure functions (tidak pakai React hooks)
 *   - hooks/  → React hooks (useState, useEffect, dll)
 * ============================================================
 */

/**
 * Format angka menjadi format currency Rupiah
 * @example formatCurrency(50000) → "Rp 50.000"
 */
export function formatCurrency(amount: number, locale = 'id-ID'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount)
}

/**
 * Format tanggal menjadi string readable
 * @example formatDate(new Date()) → "4 Mei 2026"
 */
export function formatDate(date: Date | string, locale = 'id-ID'): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d)
}

/**
 * Ubah string menjadi slug URL-friendly
 * @example slugify("Hello World!") → "hello-world"
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

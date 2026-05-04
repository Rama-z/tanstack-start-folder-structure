/**
 * ============================================================
 * lib/validation.ts — Validation Helpers
 * ============================================================
 * Kegunaan file ini:
 *   Utility functions untuk validasi yang bisa dipakai
 *   di banyak tempat.
 *
 * File ini menyediakan helper di atas Zod untuk
 * mempermudah validasi di forms, API, dll.
 * ============================================================
 */
import { z, type ZodSchema } from 'zod'

/**
 * Validasi data menggunakan Zod schema.
 * Return { success, data, errors } — pattern yang konsisten.
 *
 * @example
 * const result = validateData(loginSchema, formData)
 * if (!result.success) {
 *   console.log(result.errors) // { email: "Email wajib diisi" }
 * }
 */
export function validateData<T>(
  schema: ZodSchema<T>,
  data: unknown,
): { success: true; data: T; errors: null } | { success: false; data: null; errors: Record<string, string> } {
  const result = schema.safeParse(data)

  if (result.success) {
    return { success: true, data: result.data, errors: null }
  }

  const errors: Record<string, string> = {}
  result.error.issues.forEach((err) => {
    const path = err.path.join('.')
    if (path && !errors[path]) {
      errors[path] = err.message
    }
  })

  return { success: false, data: null, errors }
}

/**
 * Cek apakah string adalah email yang valid
 */
export function isValidEmail(email: string): boolean {
  return z.string().email().safeParse(email).success
}

/**
 * Cek apakah string adalah URL yang valid
 */
export function isValidUrl(url: string): boolean {
  return z.string().url().safeParse(url).success
}

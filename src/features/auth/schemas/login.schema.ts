/**
 * ============================================================
 * features/auth/schemas/login.schema.ts — Login Validation Schema
 * ============================================================
 * Kegunaan folder `features/<feature>/schemas/`:
 *   Menyimpan Zod schemas untuk validasi form/data
 *   yang terkait fitur ini.
 *
 * Schemas digunakan untuk:
 *   - Validasi form input (client-side)
 *   - Validasi request body (server-side)
 *   - Auto-generate TypeScript types dari schema
 *
 * Library: Zod (type-safe schema validation)
 * ============================================================
 */
import { z } from 'zod'

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email wajib diisi')
    .email('Format email tidak valid'),
  password: z
    .string()
    .min(1, 'Password wajib diisi')
    .min(8, 'Password minimal 8 karakter'),
})

/** Type otomatis dari schema — tidak perlu tulis manual! */
export type LoginFormData = z.infer<typeof loginSchema>

export const registerSchema = z
  .object({
    name: z.string().min(1, 'Nama wajib diisi').min(2, 'Nama minimal 2 karakter'),
    email: z.string().min(1, 'Email wajib diisi').email('Format email tidak valid'),
    password: z.string().min(8, 'Password minimal 8 karakter'),
    confirmPassword: z.string().min(1, 'Konfirmasi password wajib diisi'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Password tidak cocok',
    path: ['confirmPassword'],
  })

export type RegisterFormData = z.infer<typeof registerSchema>

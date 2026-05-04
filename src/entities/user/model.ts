/**
 * ============================================================
 * entities/user/model.ts — User Entity Model
 * ============================================================
 * Kegunaan folder `entities/`:
 *   Menyimpan "business entities" — model data inti
 *   dari domain bisnis kamu.
 *
 * Entity berbeda dari feature:
 *   - Entity = DATA MODEL (apa datanya)
 *   - Feature = BUSINESS LOGIC (apa yang dilakukan dengan data)
 *
 * Contoh:
 *   - entities/user/     → shape data User
 *   - entities/product/  → shape data Product
 *   - entities/order/    → shape data Order
 *
 * Entity folder biasanya berisi:
 *   - model.ts   → TypeScript interface / Zod schema
 *   - api.ts     → CRUD functions untuk entity ini
 *   - helpers.ts → helper/transform functions
 * ============================================================
 */
import { z } from 'zod'

/** Zod schema untuk User entity */
export const userSchema = z.object({
  id: z.string(),
  name: z.string().min(2),
  email: z.string().email(),
  role: z.enum(['admin', 'editor', 'viewer']),
  status: z.enum(['active', 'inactive', 'pending']),
  avatarUrl: z.string().url().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})

/** TypeScript type — di-generate dari Zod schema */
export type User = z.infer<typeof userSchema>

/** Helper: buat full name display */
export function getUserDisplayName(user: Pick<User, 'name' | 'email'>): string {
  return user.name || user.email
}

/** Helper: cek apakah user adalah admin */
export function isAdmin(user: Pick<User, 'role'>): boolean {
  return user.role === 'admin'
}

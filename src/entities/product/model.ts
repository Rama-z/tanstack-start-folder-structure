/**
 * ============================================================
 * entities/product/model.ts — Product Entity Model
 * ============================================================
 * Model data untuk entity Product.
 * Berisi schema Zod dan helper functions.
 * ============================================================
 */
import { z } from 'zod'

export const productSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  description: z.string(),
  price: z.number().positive(),
  stock: z.number().int().min(0),
  category: z.string(),
  imageUrl: z.string().url().optional(),
  isActive: z.boolean().default(true),
  createdAt: z.string().datetime(),
})

export type Product = z.infer<typeof productSchema>

/** Helper: format harga product */
export function getProductPriceLabel(product: Pick<Product, 'price'>): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(product.price)
}

/** Helper: cek stock availability */
export function isInStock(product: Pick<Product, 'stock'>): boolean {
  return product.stock > 0
}

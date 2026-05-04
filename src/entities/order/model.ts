/**
 * ============================================================
 * entities/order/model.ts — Order Entity Model
 * ============================================================
 * Model data untuk entity Order (pesanan).
 * ============================================================
 */
import { z } from 'zod'

export const orderItemSchema = z.object({
  productId: z.string(),
  productName: z.string(),
  quantity: z.number().int().positive(),
  unitPrice: z.number().positive(),
})

export const orderSchema = z.object({
  id: z.string(),
  userId: z.string(),
  items: z.array(orderItemSchema),
  status: z.enum(['draft', 'pending', 'processing', 'shipped', 'delivered', 'cancelled']),
  totalAmount: z.number().positive(),
  shippingAddress: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})

export type OrderItem = z.infer<typeof orderItemSchema>
export type Order = z.infer<typeof orderSchema>

/** Helper: hitung total items dalam order */
export function getOrderItemCount(order: Pick<Order, 'items'>): number {
  return order.items.reduce((sum, item) => sum + item.quantity, 0)
}

/** Helper: cek apakah order bisa di-cancel */
export function isCancellable(order: Pick<Order, 'status'>): boolean {
  return ['draft', 'pending'].includes(order.status)
}

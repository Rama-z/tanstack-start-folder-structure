/**
 * ============================================================
 * features/payments/types/index.ts — Payments Feature Types
 * ============================================================
 * Types khusus untuk fitur pembayaran.
 * ============================================================
 */

export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded'
export type PaymentMethod = 'credit_card' | 'bank_transfer' | 'e_wallet'

export interface Payment {
  id: string
  orderId: string
  amount: number
  status: PaymentStatus
  method: PaymentMethod
  paidAt: string | null
}

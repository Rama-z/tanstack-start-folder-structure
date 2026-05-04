/**
 * ============================================================
 * app/providers/query-provider.tsx — React Query Provider
 * ============================================================
 * Kegunaan folder `app/providers/`:
 *   Menyimpan semua React context providers yang
 *   membungkus aplikasi. Contoh:
 *   - QueryClientProvider (TanStack Query)
 *   - ThemeProvider
 *   - AuthProvider
 *
 * Provider dipisahkan agar mudah di-compose dan di-test.
 * ============================================================
 */
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { queryClient } from '~/lib/query-client'

/**
 * QueryProvider membungkus aplikasi dengan React Query context.
 * Ini memungkinkan penggunaan hooks seperti useQuery, useMutation
 * di seluruh komponen.
 */
export function QueryProvider({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}

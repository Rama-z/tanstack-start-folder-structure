/**
 * ============================================================
 * lib/query-client.ts — TanStack Query Client Configuration
 * ============================================================
 * Kegunaan file ini:
 *   Konfigurasi singleton QueryClient untuk TanStack Query.
 *
 * Di sini kita set default options seperti:
 *   - staleTime    → berapa lama data dianggap "fresh"
 *   - gcTime       → berapa lama cache disimpan
 *   - retry        → berapa kali retry jika gagal
 *   - refetchOnWindowFocus → refresh saat tab aktif kembali
 *
 * QueryClient ini dipakai oleh QueryProvider di
 * app/providers/query-provider.tsx
 * ============================================================
 */
import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      /** Data dianggap fresh selama 5 menit */
      staleTime: 5 * 60 * 1000,

      /** Cache disimpan selama 10 menit */
      gcTime: 10 * 60 * 1000,

      /** Retry 1 kali jika gagal */
      retry: 1,

      /** Jangan refetch otomatis saat window focus */
      refetchOnWindowFocus: false,
    },
    mutations: {
      /** Retry 0 kali untuk mutations (safety) */
      retry: 0,
    },
  },
})

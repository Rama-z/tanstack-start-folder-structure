/**
 * ============================================================
 * router.tsx — Router Configuration
 * ============================================================
 * File ini mengkonfigurasi TanStack Router.
 * Semua behavior router (preloading, caching, scroll restoration)
 * dikonfigurasi di sini.
 *
 * routeTree.gen.ts akan di-generate otomatis saat dev server
 * berjalan pertama kali.
 * ============================================================
 */
import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
  })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}

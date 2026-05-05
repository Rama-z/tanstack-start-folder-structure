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
    defaultNotFoundComponent: NotFound,
  })

  return router
}

function NotFound() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        textAlign: 'center',
        padding: '2rem',
      }}
    >
      <p
        style={{
          fontSize: '5rem',
          fontWeight: 800,
          background: 'linear-gradient(135deg, #6366f1, #10b981)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: 1,
          marginBottom: '1rem',
        }}
      >
        404
      </p>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-text)' }}>
        Halaman Tidak Ditemukan
      </h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
        Halaman yang kamu cari tidak ada atau sudah dipindahkan.
      </p>
      <a
        href="/"
        style={{
          padding: '0.5rem 1.25rem',
          background: 'var(--color-primary)',
          color: '#fff',
          borderRadius: 'var(--radius-md)',
          fontWeight: 500,
          fontSize: '0.875rem',
          textDecoration: 'none',
        }}
      >
        ← Kembali ke Beranda
      </a>
    </div>
  )
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}

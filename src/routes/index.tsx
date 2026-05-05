/**
 * ============================================================
 * routes/index.tsx — Halaman Utama (Home)
 * ============================================================
 * Route file ini otomatis di-mapping ke path "/" oleh
 * TanStack Router (file-based routing).
 *
 * Di sini kita demonstrasikan:
 *   - createFileRoute untuk mendefinisikan route
 *   - Penggunaan component dari shared/components
 *   - Link navigasi ke route lain
 * ============================================================
 */
import { createFileRoute, Link } from '@tanstack/react-router'
import '~/styles/globals.css'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1
          style={{
            fontSize: '2.5rem',
            fontWeight: 700,
            background: 'linear-gradient(135deg, #6366f1, #10b981)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '0.5rem',
          }}
        >
          TanStack Start + FSD
        </h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem' }}>
          Project template dengan Feature-Sliced Design folder structure
        </p>
      </header>

      <nav
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem',
        }}
      >
        <NavCard to="/dashboard" title="📊 Dashboard" desc="Contoh halaman dashboard" />
        <NavCard to="/data-first-routing" title="🚀 Data-First Routing" desc="Konsep routing TanStack Start" />
        <NavCard to="/users" title="👥 Dynamic Routes" desc="Demo dynamic routing $userId" />
        <NavCard to="/tenants" title="🏢 Multi-Tenant" desc="Dynamic routes + role/tenant" />
        <NavCard to="/about" title="ℹ️ About" desc="Info tentang project" />
      </nav>

      <section
        style={{
          padding: '1.5rem',
          background: 'var(--color-bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
        }}
      >
        <h2 style={{ marginBottom: '1rem', fontSize: '1.3rem' }}>📁 Folder Structure</h2>
        <pre
          style={{
            fontSize: '0.85rem',
            lineHeight: 1.8,
            color: 'var(--color-text-secondary)',
            overflow: 'auto',
          }}
        >
{`src/
├── app/          → Konfigurasi, providers, routes
├── shared/       → Komponen & utilitas yang di-share
├── features/     → Fitur-fitur bisnis (auth, users, dll)
├── entities/     → Model data (user, product, order)
├── lib/          → API client, query client, auth helpers
└── styles/       → CSS global & design tokens`}
        </pre>
      </section>
    </div>
  )
}

function NavCard({ to, title, desc }: { to: string; title: string; desc: string }) {
  return (
    <Link
      to={to}
      style={{
        display: 'block',
        padding: '1.25rem',
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
        transition: 'all var(--transition-normal)',
        textDecoration: 'none',
      }}
    >
      <strong style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--color-text)' }}>
        {title}
      </strong>
      <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>{desc}</span>
    </Link>
  )
}

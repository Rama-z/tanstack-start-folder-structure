/**
 * ============================================================
 * routes/about.tsx — Halaman About
 * ============================================================
 * Contoh route sederhana yang menjelaskan tech stack.
 * ============================================================
 */
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

function AboutPage() {
  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <Link to="/" style={{ fontSize: '0.875rem' }}>
          ← Kembali
        </Link>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700 }}>About</h1>
      </div>

      <div
        style={{
          padding: '1.5rem',
          background: 'var(--color-bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
        }}
      >
        <h2 style={{ marginBottom: '1rem' }}>Tech Stack</h2>
        <ul style={{ listStyle: 'none', lineHeight: 2 }}>
          <li>⚡ <strong>TanStack Start</strong> — Full-stack React framework</li>
          <li>🧭 <strong>TanStack Router</strong> — Type-safe file-based routing</li>
          <li>🔄 <strong>TanStack Query</strong> — Server state management</li>
          <li>🎨 <strong>Tailwind CSS</strong> — Utility-first CSS</li>
          <li>📐 <strong>Zod</strong> — Schema validation</li>
        </ul>
      </div>
    </div>
  )
}

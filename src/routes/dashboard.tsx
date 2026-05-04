/**
 * ============================================================
 * routes/dashboard.tsx — Halaman Dashboard
 * ============================================================
 * Contoh route halaman dashboard yang menampilkan
 * stat cards sederhana. Menggunakan komponen dari
 * features/dashboard.
 * ============================================================
 */
import { createFileRoute, Link } from '@tanstack/react-router'
import { StatsCard } from '~/features/dashboard/components/stats-card'

export const Route = createFileRoute('/dashboard')({
  component: DashboardPage,
})

function DashboardPage() {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <Link to="/" style={{ fontSize: '0.875rem' }}>
          ← Kembali
        </Link>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Dashboard</h1>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
        }}
      >
        <StatsCard title="Total Users" value="1,234" change="+12%" />
        <StatsCard title="Revenue" value="$45,678" change="+8.5%" />
        <StatsCard title="Orders" value="567" change="+23%" />
        <StatsCard title="Conversion" value="3.2%" change="-1.2%" />
      </div>
    </div>
  )
}

/**
 * ============================================================
 * features/dashboard/components/stats-card.tsx — Stats Card
 * ============================================================
 * Contoh komponen khusus untuk fitur Dashboard.
 * Menampilkan statistik dengan label, nilai, dan perubahan.
 * ============================================================
 */

interface StatsCardProps {
  title: string
  value: string
  change: string
}

export function StatsCard({ title, value, change }: StatsCardProps) {
  const isPositive = change.startsWith('+')

  return (
    <div
      style={{
        padding: 'var(--spacing-lg)',
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
        {title}
      </p>
      <p style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.25rem' }}>{value}</p>
      <span
        style={{
          fontSize: '0.8rem',
          fontWeight: 500,
          color: isPositive ? 'var(--color-secondary)' : 'var(--color-danger)',
        }}
      >
        {change}
      </span>
    </div>
  )
}

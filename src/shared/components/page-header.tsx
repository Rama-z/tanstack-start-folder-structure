/**
 * ============================================================
 * shared/components/page-header.tsx — Reusable Page Header
 * ============================================================
 * Kegunaan folder `shared/components/`:
 *   Menyimpan komponen UI yang BUKAN bagian dari library
 *   UI primitif (itu di shared/ui/), tapi merupakan
 *   komponen yang sudah "composed" dan siap dipakai
 *   di berbagai halaman.
 *
 * Contoh: PageHeader, Navbar, Footer, Sidebar
 *
 * Perbedaan dengan shared/ui/:
 *   - shared/ui/    → primitif (Button, Input, Card)
 *   - shared/components/ → composed (PageHeader, Navbar)
 * ============================================================
 */
import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  description?: string
  actions?: ReactNode
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 'var(--spacing-xl)',
        paddingBottom: 'var(--spacing-lg)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.25rem' }}>
          {title}
        </h1>
        {description && (
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            {description}
          </p>
        )}
      </div>
      {actions && <div>{actions}</div>}
    </div>
  )
}

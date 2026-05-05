// ============================================================
// routes/tenants/index.tsx - Tenant List (Multi-Tenant Demo)
// ============================================================
// Demonstrasi dynamic routes berbasis role/tenant:
//   - Setiap tenant memiliki slug unik (bukan ID numerik)
//   - Route param menggunakan $tenantSlug (string slug)
//   - Navigasi ke /tenants/:tenantSlug untuk detail tenant
//
// Perbedaan dengan /users/$userId:
//   - $userId = parameter numerik sederhana
//   - $tenantSlug = parameter string slug (contoh: "acme-corp")
//   - Tenant bisa punya nested routes (members, settings, dll)
// ============================================================
import { createFileRoute, Link } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

// Type definitions
interface Tenant {
  slug: string
  name: string
  plan: 'free' | 'pro' | 'enterprise'
  membersCount: number
  role: 'owner' | 'admin' | 'member'
  logoEmoji: string
  createdAt: string
}

// Mock data: daftar tenant/organisasi
const TENANTS: Tenant[] = [
  {
    slug: 'acme-corp',
    name: 'Acme Corporation',
    plan: 'enterprise',
    membersCount: 48,
    role: 'owner',
    logoEmoji: '🏢',
    createdAt: '2023-06-15T00:00:00Z',
  },
  {
    slug: 'startup-xyz',
    name: 'Startup XYZ',
    plan: 'pro',
    membersCount: 12,
    role: 'admin',
    logoEmoji: '🚀',
    createdAt: '2024-01-20T00:00:00Z',
  },
  {
    slug: 'freelance-dev',
    name: 'Freelance Dev',
    plan: 'free',
    membersCount: 1,
    role: 'owner',
    logoEmoji: '💻',
    createdAt: '2024-08-05T00:00:00Z',
  },
  {
    slug: 'agency-digital',
    name: 'Agency Digital Nusantara',
    plan: 'pro',
    membersCount: 23,
    role: 'member',
    logoEmoji: '🎨',
    createdAt: '2023-11-10T00:00:00Z',
  },
]

// Server function
const fetchTenants = createServerFn({ method: 'GET' }).handler(async () => {
  await new Promise((r) => setTimeout(r, 100))
  return { tenants: TENANTS }
})

export const Route = createFileRoute('/tenants/')({
  loader: () => fetchTenants(),
  head: () => ({
    meta: [
      { title: 'Tenants - Multi-Tenant Routes Demo' },
      { name: 'description', content: 'Demo dynamic routing berbasis tenant/role' },
    ],
  }),
  component: TenantsPage,
})

function TenantsPage() {
  const { tenants } = Route.useLoaderData()

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '2rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
        <Link to="/" style={{ fontSize: '0.875rem', color: 'var(--color-primary)' }}>
          {'<'}- Kembali
        </Link>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Multi-Tenant Routes</h1>
      </div>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem', lineHeight: 1.6 }}>
        Demo dynamic routes menggunakan <strong>slug tenant</strong> sebagai parameter,
        bukan ID numerik. Setiap tenant punya role dan nested routes sendiri.
      </p>

      {/* Concept Banner */}
      <div
        style={{
          padding: '1rem 1.25rem',
          background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
          borderRadius: 'var(--radius-lg)',
          color: '#fff',
          marginBottom: '2rem',
          fontSize: '0.9rem',
          lineHeight: 1.6,
        }}
      >
        <strong>Konsep Slug-Based Routes:</strong>{' '}
        <code>$tenantSlug.tsx</code> menggunakan <strong>slug</strong> (contoh: "acme-corp")
        alih-alih ID numerik. Ini pattern umum untuk multi-tenant SaaS apps.
      </div>

      {/* Tenants Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '1rem',
          marginBottom: '2rem',
        }}
      >
        {tenants.map((tenant) => (
          <Link
            key={tenant.slug}
            to="/tenants/$tenantSlug"
            params={{ tenantSlug: tenant.slug }}
            style={{
              display: 'block',
              padding: '1.25rem',
              background: 'var(--color-bg-card)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border)',
              textDecoration: 'none',
              transition: 'all var(--transition-normal)',
            }}
          >
            {/* Tenant Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '2rem' }}>{tenant.logoEmoji}</span>
              <div>
                <p style={{ fontWeight: 600, color: 'var(--color-text)' }}>{tenant.name}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontFamily: 'monospace' }}>
                  /{tenant.slug}
                </p>
              </div>
            </div>

            {/* Tenant Meta */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <PlanBadge plan={tenant.plan} />
              <RoleBadge role={tenant.role} />
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                {tenant.membersCount} members
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* File Structure Explanation */}
      <div
        style={{
          padding: '1.25rem',
          background: 'var(--color-bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          marginBottom: '1.5rem',
        }}
      >
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>
          Struktur File
        </h3>
        <pre
          style={{
            fontSize: '0.8rem',
            lineHeight: 1.8,
            color: 'var(--color-text-secondary)',
            overflow: 'auto',
          }}
        >
{`src/routes/tenants/
  index.tsx                /tenants                (halaman ini)
  $tenantSlug.tsx          /tenants/:tenantSlug    (tenant overview)
  $tenantSlug/
    members.tsx            /tenants/:slug/members  (nested dynamic!)`}
        </pre>
      </div>

      {/* Comparison: ID vs Slug */}
      <div
        style={{
          padding: '1.25rem',
          background: 'var(--color-bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
        }}
      >
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>
          ID vs Slug vs Role - Kapan Pakai Apa?
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
          <p><code>$userId</code> (ID) - Untuk resource unik, contoh: /users/42</p>
          <p><code>$tenantSlug</code> (Slug) - Untuk multi-tenant, contoh: /tenants/acme-corp</p>
          <p><code>$role</code> (Enum) - Untuk filter/grouping, contoh: /roles/admin</p>
        </div>
      </div>
    </div>
  )
}

// -- Sub-components --

function PlanBadge({ plan }: { plan: string }) {
  const colors: Record<string, string> = {
    free: 'var(--color-text-muted)',
    pro: 'var(--color-info)',
    enterprise: 'var(--color-warning)',
  }
  return (
    <span
      style={{
        fontSize: '0.7rem',
        fontWeight: 600,
        padding: '0.15rem 0.5rem',
        borderRadius: 'var(--radius-full)',
        background: `color-mix(in srgb, ${colors[plan] || 'gray'} 15%, transparent)`,
        color: colors[plan] || 'gray',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
      }}
    >
      {plan}
    </span>
  )
}

function RoleBadge({ role }: { role: string }) {
  const colors: Record<string, string> = {
    owner: 'var(--color-danger)',
    admin: 'var(--color-warning)',
    member: 'var(--color-secondary)',
  }
  return (
    <span
      style={{
        fontSize: '0.7rem',
        fontWeight: 600,
        padding: '0.15rem 0.5rem',
        borderRadius: 'var(--radius-full)',
        background: `color-mix(in srgb, ${colors[role] || 'gray'} 15%, transparent)`,
        color: colors[role] || 'gray',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
      }}
    >
      {role}
    </span>
  )
}

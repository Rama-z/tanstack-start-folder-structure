// ============================================================
// routes/tenants/$tenantSlug.tsx - Tenant Detail (Slug-Based)
// ============================================================
// Dynamic route menggunakan SLUG alih-alih ID numerik.
//
// Perbedaan utama dengan $userId:
//   - $userId.tsx  = /users/1, /users/42 (numeric ID)
//   - $tenantSlug  = /tenants/acme-corp (human-readable slug)
//
// Keuntungan slug-based routes:
//   - URL lebih SEO-friendly dan readable
//   - User bisa mengetik URL langsung
//   - Cocok untuk multi-tenant SaaS applications
//
// File ini juga mendemonstrasikan:
//   - Layout route ($tenantSlug.tsx sebagai layout)
//   - Outlet untuk nested child routes
//   - Context sharing ke child routes via beforeLoad
// ============================================================
import { createFileRoute, Link, Outlet, notFound } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import type { User } from '~/entities/user/model'

// Types
interface Tenant {
  slug: string
  name: string
  plan: 'free' | 'pro' | 'enterprise'
  membersCount: number
  role: 'owner' | 'admin' | 'member'
  logoEmoji: string
  createdAt: string
  description: string
}

// Mock database
const TENANTS_DB: Record<string, Tenant> = {
  'acme-corp': {
    slug: 'acme-corp',
    name: 'Acme Corporation',
    plan: 'enterprise',
    membersCount: 48,
    role: 'owner',
    logoEmoji: '🏢',
    createdAt: '2023-06-15T00:00:00Z',
    description: 'Enterprise company with full-stack development team. Focused on B2B SaaS solutions.',
  },
  'startup-xyz': {
    slug: 'startup-xyz',
    name: 'Startup XYZ',
    plan: 'pro',
    membersCount: 12,
    role: 'admin',
    logoEmoji: '🚀',
    createdAt: '2024-01-20T00:00:00Z',
    description: 'Early-stage startup building the next generation of developer tools.',
  },
  'freelance-dev': {
    slug: 'freelance-dev',
    name: 'Freelance Dev',
    plan: 'free',
    membersCount: 1,
    role: 'owner',
    logoEmoji: '💻',
    createdAt: '2024-08-05T00:00:00Z',
    description: 'Solo developer workspace for personal and client projects.',
  },
  'agency-digital': {
    slug: 'agency-digital',
    name: 'Agency Digital Nusantara',
    plan: 'pro',
    membersCount: 23,
    role: 'member',
    logoEmoji: '🎨',
    createdAt: '2023-11-10T00:00:00Z',
    description: 'Full-service digital agency specializing in web and mobile development.',
  },
}

const MEMBERS_DB: Record<string, Array<Pick<User, 'id' | 'name' | 'email' | 'role' | 'status'>>> = {
  'acme-corp': [
    { id: '1', name: 'Budi Santoso', email: 'budi@acme.com', role: 'admin', status: 'active' },
    { id: '2', name: 'Siti Rahayu', email: 'siti@acme.com', role: 'editor', status: 'active' },
    { id: '3', name: 'Agus Wijaya', email: 'agus@acme.com', role: 'viewer', status: 'active' },
    { id: '4', name: 'Dewi Permata', email: 'dewi@acme.com', role: 'editor', status: 'inactive' },
  ],
  'startup-xyz': [
    { id: '5', name: 'Andi Firmansyah', email: 'andi@xyz.io', role: 'admin', status: 'active' },
    { id: '6', name: 'Rina Susanti', email: 'rina@xyz.io', role: 'editor', status: 'active' },
  ],
  'freelance-dev': [
    { id: '7', name: 'Rama Developer', email: 'rama@dev.io', role: 'admin', status: 'active' },
  ],
  'agency-digital': [
    { id: '8', name: 'Fajar Nugroho', email: 'fajar@agency.id', role: 'admin', status: 'active' },
    { id: '9', name: 'Putri Handayani', email: 'putri@agency.id', role: 'editor', status: 'active' },
    { id: '10', name: 'Hendra Setiawan', email: 'hendra@agency.id', role: 'viewer', status: 'pending' },
  ],
}

// Server function: fetch tenant + members by slug
const fetchTenantBySlug = createServerFn({ method: 'GET' })
  .inputValidator((data: { slug: string }) => data)
  .handler(async ({ data }) => {
    await new Promise((r) => setTimeout(r, 100))

    const tenant = TENANTS_DB[data.slug]
    if (!tenant) return null

    const members = MEMBERS_DB[data.slug] || []
    return { tenant, members }
  })

// Route definition
// Catatan: file ini berfungsi sebagai LAYOUT route karena
// ada folder $tenantSlug/ yang berisi child routes (members.tsx)
export const Route = createFileRoute('/tenants/$tenantSlug')({
  // params.tenantSlug otomatis typed dari nama file!
  loader: async ({ params }) => {
    const result = await fetchTenantBySlug({ data: { slug: params.tenantSlug } })

    if (!result) {
      throw notFound()
    }

    return result
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.tenant.name || 'Tenant'} - Overview` },
    ],
  }),
  notFoundComponent: () => (
    <div style={{ maxWidth: '500px', margin: '4rem auto', textAlign: 'center', padding: '2rem' }}>
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{':/)'}</div>
      <h2 style={{ marginBottom: '0.5rem' }}>Tenant Tidak Ditemukan</h2>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
        Slug tenant yang diminta tidak terdaftar.
      </p>
      <Link
        to="/tenants"
        style={{
          display: 'inline-block',
          padding: '0.5rem 1.5rem',
          background: 'var(--color-primary)',
          color: '#fff',
          borderRadius: 'var(--radius-md)',
          textDecoration: 'none',
        }}
      >
        Kembali ke Daftar Tenant
      </Link>
    </div>
  ),
  component: TenantDetailPage,
})

function TenantDetailPage() {
  const { tenant, members } = Route.useLoaderData()
  const { tenantSlug } = Route.useParams()

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '2rem' }}>
      {/* Breadcrumb */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.85rem',
          color: 'var(--color-text-muted)',
          marginBottom: '2rem',
        }}
      >
        <Link to="/" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>Home</Link>
        <span>/</span>
        <Link to="/tenants" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>Tenants</Link>
        <span>/</span>
        <span style={{ color: 'var(--color-text)' }}>{tenant.name}</span>
      </nav>

      {/* Tenant Header Card */}
      <div
        style={{
          padding: '2rem',
          background: 'var(--color-bg-card)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          marginBottom: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
          <span style={{ fontSize: '3.5rem' }}>{tenant.logoEmoji}</span>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{tenant.name}</h1>
              <PlanBadge plan={tenant.plan} />
            </div>
            <p style={{ fontSize: '0.85rem', fontFamily: 'monospace', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>
              /{tenantSlug}
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
              {tenant.description}
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
              <RoleBadge role={tenant.role} />
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                Bergabung {new Date(tenant.createdAt).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <StatCard label="Members" value={String(tenant.membersCount)} />
        <StatCard label="Your Role" value={tenant.role.toUpperCase()} />
        <StatCard label="Plan" value={tenant.plan.toUpperCase()} />
      </div>

      {/* Members Table */}
      <div
        style={{
          padding: '1.25rem',
          background: 'var(--color-bg-card)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          marginBottom: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 600 }}>
            Members ({members.length})
          </h2>
          <Link
            to="/tenants/$tenantSlug/members"
            params={{ tenantSlug }}
            style={{
              fontSize: '0.8rem',
              color: 'var(--color-primary)',
              textDecoration: 'none',
            }}
          >
            Lihat Semua {'>'}
          </Link>
        </div>

        {members.map((member) => (
          <div
            key={member.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 0',
              borderBottom: '1px solid var(--color-border)',
            }}
          >
            <div
              style={{
                width: '2rem',
                height: '2rem',
                borderRadius: 'var(--radius-full)',
                background: `hsl(${Number(member.id) * 45}, 55%, 60%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 600,
                color: '#fff',
                fontSize: '0.75rem',
                flexShrink: 0,
              }}
            >
              {member.name.charAt(0)}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: '0.85rem', fontWeight: 500 }}>{member.name}</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{member.email}</p>
            </div>
            <MiniRoleBadge role={member.role} />
            <StatusDot status={member.status} />
          </div>
        ))}
      </div>

      {/* Outlet for nested routes */}
      <Outlet />

      {/* Code Explanation */}
      <div
        style={{
          padding: '1.25rem',
          background: 'var(--color-bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
        }}
      >
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>
          Slug vs ID: Code Comparison
        </h3>
        <pre
          style={{
            fontSize: '0.78rem',
            lineHeight: 1.7,
            color: 'var(--color-text-secondary)',
            overflow: 'auto',
          }}
        >
{`// ====== ID-Based Route ======
// File: routes/users/$userId.tsx
// URL:  /users/42
const { userId } = Route.useParams()
// userId = "42"

// ====== Slug-Based Route ======
// File: routes/tenants/$tenantSlug.tsx
// URL:  /tenants/${tenantSlug}
const { tenantSlug } = Route.useParams()
// tenantSlug = "${tenantSlug}"

// ====== Link ke Slug Route ======
<Link
  to="/tenants/$tenantSlug"
  params={{ tenantSlug: '${tenantSlug}' }}
>
  ${tenant.name}
</Link>

// ====== Nested Dynamic Route ======
// File: routes/tenants/$tenantSlug/members.tsx
// URL:  /tenants/${tenantSlug}/members
<Link
  to="/tenants/$tenantSlug/members"
  params={{ tenantSlug: '${tenantSlug}' }}
>
  Lihat Members
</Link>`}
        </pre>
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
        padding: '0.2rem 0.6rem',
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
        fontSize: '0.75rem',
        fontWeight: 600,
        padding: '0.2rem 0.6rem',
        borderRadius: 'var(--radius-full)',
        background: `color-mix(in srgb, ${colors[role] || 'gray'} 15%, transparent)`,
        color: colors[role] || 'gray',
        textTransform: 'uppercase',
      }}
    >
      {role}
    </span>
  )
}

function MiniRoleBadge({ role }: { role: string }) {
  const c: Record<string, string> = { admin: 'var(--color-danger)', editor: 'var(--color-warning)', viewer: 'var(--color-info)' }
  return (
    <span style={{ fontSize: '0.65rem', fontWeight: 600, color: c[role] || 'gray', textTransform: 'uppercase' }}>
      {role}
    </span>
  )
}

function StatusDot({ status }: { status: string }) {
  const c: Record<string, string> = { active: 'var(--color-secondary)', inactive: 'var(--color-text-muted)', pending: 'var(--color-warning)' }
  return (
    <span
      style={{
        width: '0.5rem',
        height: '0.5rem',
        borderRadius: 'var(--radius-full)',
        background: c[status] || 'gray',
        flexShrink: 0,
      }}
    />
  )
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        padding: '1.25rem',
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
        textAlign: 'center',
      }}
    >
      <p style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>{value}</p>
      <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{label}</p>
    </div>
  )
}

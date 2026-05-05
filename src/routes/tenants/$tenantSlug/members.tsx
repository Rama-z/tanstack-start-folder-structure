// ============================================================
// routes/tenants/$tenantSlug/members.tsx - Nested Dynamic Route
// ============================================================
// Demonstrasi NESTED DYNAMIC ROUTES:
//   URL: /tenants/:tenantSlug/members
//
// Ini adalah child route dari $tenantSlug.tsx (layout route).
// Artinya:
//   1. Parent loader ($tenantSlug.tsx) berjalan duluan
//   2. Members loader (file ini) berjalan setelahnya
//   3. Komponen ini di-render DALAM <Outlet /> milik parent
//
// Akses parent params:
//   Route.useParams() -> { tenantSlug: "acme-corp" }
//   Parent data bisa diakses via context (jika di-set di beforeLoad)
// ============================================================
import { createFileRoute, Link } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

interface Member {
  id: string
  name: string
  email: string
  role: 'owner' | 'admin' | 'editor' | 'viewer'
  status: 'active' | 'inactive' | 'pending'
  joinedAt: string
  lastActive: string
}

// Mock members database per tenant
const MEMBERS_BY_TENANT: Record<string, Member[]> = {
  'acme-corp': [
    { id: '1', name: 'Budi Santoso', email: 'budi@acme.com', role: 'owner', status: 'active', joinedAt: '2023-06-15T00:00:00Z', lastActive: '2026-05-05T08:00:00Z' },
    { id: '2', name: 'Siti Rahayu', email: 'siti@acme.com', role: 'admin', status: 'active', joinedAt: '2023-07-01T00:00:00Z', lastActive: '2026-05-04T15:30:00Z' },
    { id: '3', name: 'Agus Wijaya', email: 'agus@acme.com', role: 'editor', status: 'active', joinedAt: '2023-09-10T00:00:00Z', lastActive: '2026-05-03T10:00:00Z' },
    { id: '4', name: 'Dewi Permata', email: 'dewi@acme.com', role: 'editor', status: 'inactive', joinedAt: '2024-01-15T00:00:00Z', lastActive: '2026-03-20T09:00:00Z' },
    { id: '5', name: 'Rudi Hartono', email: 'rudi@acme.com', role: 'viewer', status: 'active', joinedAt: '2024-03-22T00:00:00Z', lastActive: '2026-05-05T07:45:00Z' },
    { id: '6', name: 'Maya Sari', email: 'maya@acme.com', role: 'viewer', status: 'pending', joinedAt: '2026-05-01T00:00:00Z', lastActive: '2026-05-01T00:00:00Z' },
  ],
  'startup-xyz': [
    { id: '7', name: 'Andi Firmansyah', email: 'andi@xyz.io', role: 'owner', status: 'active', joinedAt: '2024-01-20T00:00:00Z', lastActive: '2026-05-05T09:00:00Z' },
    { id: '8', name: 'Rina Susanti', email: 'rina@xyz.io', role: 'admin', status: 'active', joinedAt: '2024-02-15T00:00:00Z', lastActive: '2026-05-04T18:00:00Z' },
    { id: '9', name: 'Doni Prasetyo', email: 'doni@xyz.io', role: 'editor', status: 'active', joinedAt: '2024-06-01T00:00:00Z', lastActive: '2026-05-05T06:30:00Z' },
  ],
  'freelance-dev': [
    { id: '10', name: 'Rama Developer', email: 'rama@dev.io', role: 'owner', status: 'active', joinedAt: '2024-08-05T00:00:00Z', lastActive: '2026-05-05T10:00:00Z' },
  ],
  'agency-digital': [
    { id: '11', name: 'Fajar Nugroho', email: 'fajar@agency.id', role: 'owner', status: 'active', joinedAt: '2023-11-10T00:00:00Z', lastActive: '2026-05-05T08:30:00Z' },
    { id: '12', name: 'Putri Handayani', email: 'putri@agency.id', role: 'admin', status: 'active', joinedAt: '2023-12-01T00:00:00Z', lastActive: '2026-05-04T17:00:00Z' },
    { id: '13', name: 'Hendra Setiawan', email: 'hendra@agency.id', role: 'editor', status: 'pending', joinedAt: '2026-04-28T00:00:00Z', lastActive: '2026-04-28T00:00:00Z' },
    { id: '14', name: 'Lina Marlina', email: 'lina@agency.id', role: 'viewer', status: 'active', joinedAt: '2024-03-15T00:00:00Z', lastActive: '2026-05-03T14:00:00Z' },
  ],
}

const fetchTenantMembers = createServerFn({ method: 'GET' })
  .inputValidator((data: { slug: string }) => data)
  .handler(async ({ data }) => {
    await new Promise((r) => setTimeout(r, 80))
    const members = MEMBERS_BY_TENANT[data.slug] || []

    // Group by role for stats
    const byRole = {
      owner: members.filter((m) => m.role === 'owner').length,
      admin: members.filter((m) => m.role === 'admin').length,
      editor: members.filter((m) => m.role === 'editor').length,
      viewer: members.filter((m) => m.role === 'viewer').length,
    }

    return { members, byRole, total: members.length }
  })

export const Route = createFileRoute('/tenants/$tenantSlug/members')({
  loader: ({ params }) =>
    fetchTenantMembers({ data: { slug: params.tenantSlug } }),
  head: () => ({
    meta: [{ title: 'Members - Tenant Management' }],
  }),
  component: MembersPage,
})

function MembersPage() {
  const { members, byRole, total } = Route.useLoaderData()
  const { tenantSlug } = Route.useParams()

  return (
    <div style={{ marginTop: '1.5rem' }}>
      {/* Section Header */}
      <div
        style={{
          padding: '1.25rem',
          background: 'linear-gradient(135deg, var(--color-secondary), #0891b2)',
          borderRadius: 'var(--radius-lg)',
          color: '#fff',
          marginBottom: '1.5rem',
        }}
      >
        <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.25rem' }}>
          Member Management
        </h2>
        <p style={{ fontSize: '0.85rem', opacity: 0.9 }}>
          Nested route: /tenants/{tenantSlug}/members
        </p>
      </div>

      {/* Role Stats */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '0.75rem',
          marginBottom: '1.5rem',
        }}
      >
        <RoleStatCard label="Owner" count={byRole.owner} color="var(--color-danger)" />
        <RoleStatCard label="Admin" count={byRole.admin} color="var(--color-warning)" />
        <RoleStatCard label="Editor" count={byRole.editor} color="var(--color-info)" />
        <RoleStatCard label="Viewer" count={byRole.viewer} color="var(--color-secondary)" />
      </div>

      {/* Members Table */}
      <div
        style={{
          background: 'var(--color-bg-card)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          overflow: 'hidden',
          marginBottom: '1.5rem',
        }}
      >
        {/* Table Header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 100px 80px 120px',
            padding: '0.75rem 1rem',
            background: 'var(--color-bg-secondary)',
            fontSize: '0.75rem',
            fontWeight: 600,
            color: 'var(--color-text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          <span>Name</span>
          <span>Email</span>
          <span>Role</span>
          <span>Status</span>
          <span>Joined</span>
        </div>

        {/* Table Rows */}
        {members.map((member, i) => (
          <div
            key={member.id}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 100px 80px 120px',
              padding: '0.75rem 1rem',
              alignItems: 'center',
              borderTop: i > 0 ? '1px solid var(--color-border)' : undefined,
              fontSize: '0.85rem',
            }}
          >
            {/* Name */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div
                style={{
                  width: '1.75rem',
                  height: '1.75rem',
                  borderRadius: 'var(--radius-full)',
                  background: `hsl(${Number(member.id) * 40}, 55%, 60%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 600,
                  color: '#fff',
                  fontSize: '0.7rem',
                  flexShrink: 0,
                }}
              >
                {member.name.charAt(0)}
              </div>
              <span style={{ fontWeight: 500 }}>{member.name}</span>
            </div>

            {/* Email */}
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
              {member.email}
            </span>

            {/* Role */}
            <RolePill role={member.role} />

            {/* Status */}
            <StatusPill status={member.status} />

            {/* Joined */}
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
              {new Date(member.joinedAt).toLocaleDateString('id-ID', { month: 'short', year: 'numeric' })}
            </span>
          </div>
        ))}

        {/* Footer */}
        <div
          style={{
            padding: '0.75rem 1rem',
            background: 'var(--color-bg-secondary)',
            fontSize: '0.8rem',
            color: 'var(--color-text-muted)',
          }}
        >
          Total: {total} members
        </div>
      </div>

      {/* Nested Route Explanation */}
      <div
        style={{
          padding: '1.25rem',
          background: 'var(--color-bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
        }}
      >
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>
          Nested Dynamic Route Pattern
        </h3>
        <pre
          style={{
            fontSize: '0.78rem',
            lineHeight: 1.7,
            color: 'var(--color-text-secondary)',
            overflow: 'auto',
          }}
        >
{`// Folder structure:
routes/tenants/
  index.tsx            /tenants
  $tenantSlug.tsx      /tenants/:slug     (LAYOUT - punya Outlet)
  $tenantSlug/
    members.tsx        /tenants/:slug/members (CHILD - render di Outlet)

// Execution order saat navigasi ke /tenants/acme-corp/members:
// 1. $tenantSlug.tsx loader  -> fetch tenant data
// 2. members.tsx loader      -> fetch members data (PARALLEL!)
// 3. $tenantSlug.tsx render  -> layout + <Outlet/>
// 4. members.tsx render      -> render INSIDE Outlet

// Akses parent params di child route:
const { tenantSlug } = Route.useParams()
// tenantSlug = "${tenantSlug}" (inherited dari parent!)`}
        </pre>
      </div>
    </div>
  )
}

// -- Sub-components --

function RoleStatCard({ label, count, color }: { label: string; count: number; color: string }) {
  return (
    <div
      style={{
        padding: '0.75rem',
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--color-border)',
        textAlign: 'center',
      }}
    >
      <p style={{ fontSize: '1.25rem', fontWeight: 700, color }}>{count}</p>
      <p style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>{label}</p>
    </div>
  )
}

function RolePill({ role }: { role: string }) {
  const c: Record<string, string> = {
    owner: 'var(--color-danger)',
    admin: 'var(--color-warning)',
    editor: 'var(--color-info)',
    viewer: 'var(--color-secondary)',
  }
  return (
    <span
      style={{
        fontSize: '0.65rem',
        fontWeight: 600,
        padding: '0.15rem 0.4rem',
        borderRadius: 'var(--radius-full)',
        background: `color-mix(in srgb, ${c[role] || 'gray'} 15%, transparent)`,
        color: c[role] || 'gray',
        textTransform: 'uppercase',
        width: 'fit-content',
      }}
    >
      {role}
    </span>
  )
}

function StatusPill({ status }: { status: string }) {
  const c: Record<string, string> = {
    active: 'var(--color-secondary)',
    inactive: 'var(--color-text-muted)',
    pending: 'var(--color-warning)',
  }
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
      <span style={{ width: '0.4rem', height: '0.4rem', borderRadius: '50%', background: c[status] || 'gray' }} />
      {status}
    </span>
  )
}

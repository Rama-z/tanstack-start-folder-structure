// ============================================================
// routes/users/index.tsx - Users List (Dynamic Routes Demo)
// ============================================================
// Halaman daftar user yang mendemonstrasikan:
//   1. Folder-based route nesting (routes/users/ = /users)
//   2. Server function untuk fetch data
//   3. Link ke dynamic route /users/$userId
//
// Concepts:
//   - createFileRoute('/users/') = halaman index di /users
//   - Link to="/users/$userId" params={{ userId }} = navigasi dynamic
// ============================================================
import { createFileRoute, Link } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import type { User } from '~/entities/user/model'

// Server function: simulasi fetch users dari database
const fetchUsers = createServerFn({ method: 'GET' }).handler(async () => {
  // Simulasi delay network
  await new Promise((r) => setTimeout(r, 150))

  const users: User[] = [
    {
      id: '1',
      name: 'Budi Santoso',
      email: 'budi@example.com',
      role: 'admin',
      status: 'active',
      avatarUrl: undefined,
      createdAt: '2024-01-15T08:30:00Z',
      updatedAt: '2024-06-01T10:00:00Z',
    },
    {
      id: '2',
      name: 'Siti Nurhaliza',
      email: 'siti@example.com',
      role: 'editor',
      status: 'active',
      avatarUrl: undefined,
      createdAt: '2024-03-22T14:00:00Z',
      updatedAt: '2024-07-10T09:30:00Z',
    },
    {
      id: '3',
      name: 'Agus Pratama',
      email: 'agus@example.com',
      role: 'viewer',
      status: 'inactive',
      avatarUrl: undefined,
      createdAt: '2024-05-10T11:15:00Z',
      updatedAt: '2024-08-20T16:45:00Z',
    },
    {
      id: '4',
      name: 'Dewi Lestari',
      email: 'dewi@example.com',
      role: 'editor',
      status: 'active',
      avatarUrl: undefined,
      createdAt: '2024-02-28T09:00:00Z',
      updatedAt: '2024-09-05T13:20:00Z',
    },
    {
      id: '5',
      name: 'Rudi Hermawan',
      email: 'rudi@example.com',
      role: 'viewer',
      status: 'pending',
      avatarUrl: undefined,
      createdAt: '2024-08-01T07:45:00Z',
      updatedAt: '2024-10-12T11:30:00Z',
    },
  ]

  return { users, total: users.length }
})

export const Route = createFileRoute('/users/')({
  loader: () => fetchUsers(),
  head: () => ({
    meta: [
      { title: 'Users - Dynamic Routes Demo' },
      { name: 'description', content: 'Demonstrasi dynamic routing TanStack Start' },
    ],
  }),
  component: UsersPage,
})

function UsersPage() {
  const { users, total } = Route.useLoaderData()

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '2rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
        <Link to="/" style={{ fontSize: '0.875rem', color: 'var(--color-primary)' }}>
          {'<'}- Kembali
        </Link>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Dynamic Routes</h1>
      </div>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem', lineHeight: 1.6 }}>
        Halaman ini mendemonstrasikan konsep <strong>Dynamic Routes</strong> di TanStack.
        Klik salah satu user untuk navigasi ke <code>/users/$userId</code> - sebuah dynamic route.
      </p>

      {/* Info Banner */}
      <div
        style={{
          padding: '1rem 1.25rem',
          background: 'linear-gradient(135deg, var(--color-info), var(--color-primary))',
          borderRadius: 'var(--radius-lg)',
          color: '#fff',
          marginBottom: '2rem',
          fontSize: '0.9rem',
        }}
      >
        <strong>Konsep Dynamic Route:</strong> File <code>$userId.tsx</code> di folder{' '}
        <code>routes/users/</code> otomatis menjadi route <code>/users/:userId</code>.
        Tanda <code>$</code> pada nama file = parameter dinamis.
      </div>

      {/* Users List */}
      <div style={{ marginBottom: '2rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem',
          }}
        >
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600 }}>
            Daftar User ({total})
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {users.map((user) => (
            <Link
              key={user.id}
              to="/users/$userId"
              params={{ userId: user.id }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1rem 1.25rem',
                background: 'var(--color-bg-card)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--color-border)',
                textDecoration: 'none',
                transition: 'all var(--transition-normal)',
              }}
            >
              {/* Avatar */}
              <div
                style={{
                  width: '2.75rem',
                  height: '2.75rem',
                  borderRadius: 'var(--radius-full)',
                  background: `hsl(${Number(user.id) * 72}, 60%, 65%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  color: '#fff',
                  fontSize: '1rem',
                  flexShrink: 0,
                }}
              >
                {user.name.charAt(0)}
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <p
                  style={{
                    fontWeight: 600,
                    color: 'var(--color-text)',
                    marginBottom: '0.15rem',
                  }}
                >
                  {user.name}
                </p>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                  {user.email}
                </p>
              </div>

              {/* Badges */}
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <RoleBadge role={user.role} />
                <StatusBadge status={user.status} />
              </div>

              {/* Arrow */}
              <span style={{ color: 'var(--color-text-muted)', fontSize: '1.2rem' }}>
                {'>'}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Explanation */}
      <div
        style={{
          padding: '1.25rem',
          background: 'var(--color-bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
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
{`src/routes/users/
  index.tsx       /users         (halaman ini)
  $userId.tsx     /users/:userId (detail user - DYNAMIC!)`}
        </pre>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.75rem', lineHeight: 1.6 }}>
          File dengan prefix <code>$</code> otomatis menjadi dynamic route segment.
          Nilai parameter bisa diakses via <code>Route.useParams()</code> di komponen
          atau <code>params</code> di loader.
        </p>
      </div>
    </div>
  )
}

// -- Sub-components --

function RoleBadge({ role }: { role: string }) {
  const colors: Record<string, string> = {
    admin: 'var(--color-danger)',
    editor: 'var(--color-warning)',
    viewer: 'var(--color-info)',
  }
  return (
    <span
      style={{
        fontSize: '0.7rem',
        fontWeight: 600,
        padding: '0.2rem 0.6rem',
        borderRadius: 'var(--radius-full)',
        background: `color-mix(in srgb, ${colors[role] || 'var(--color-text-muted)'} 15%, transparent)`,
        color: colors[role] || 'var(--color-text-muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
      }}
    >
      {role}
    </span>
  )
}

function StatusBadge({ status }: { status: string }) {
  const dotColor: Record<string, string> = {
    active: 'var(--color-secondary)',
    inactive: 'var(--color-text-muted)',
    pending: 'var(--color-warning)',
  }
  return (
    <span
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.35rem',
        fontSize: '0.75rem',
        color: 'var(--color-text-secondary)',
      }}
    >
      <span
        style={{
          width: '0.5rem',
          height: '0.5rem',
          borderRadius: 'var(--radius-full)',
          background: dotColor[status] || 'var(--color-text-muted)',
        }}
      />
      {status}
    </span>
  )
}

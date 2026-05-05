// ============================================================
// routes/users/$userId.tsx - Dynamic Route (User Detail)
// ============================================================
// File ini mendemonstrasikan DYNAMIC ROUTES di TanStack:
//
//   1. Nama file "$userId.tsx" = route parameter
//      Path: /users/:userId (contoh: /users/1, /users/42)
//
//   2. Akses parameter via:
//      - loader({ params }) = di server, sebelum render
//      - Route.useParams()  = di komponen
//
//   3. Validasi parameter via params.parse (opsional)
//      Bisa pakai Zod untuk memastikan parameter valid
//
// File yang terlibat:
//   - routes/users/$userId.tsx  (file ini)
//   - routes/users/index.tsx    (parent list page)
//   - entities/user/model.ts    (User type definition)
// ============================================================
import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import type { User } from '~/entities/user/model'

// Mock database - di produksi ini akan jadi query ke DB
const MOCK_USERS: User[] = [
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

// Server function: fetch single user by ID
// Di produksi, ini akan query database
const fetchUserById = createServerFn({ method: 'GET' })
  .inputValidator((data: { userId: string }) => data)
  .handler(async ({ data }) => {
    await new Promise((r) => setTimeout(r, 100))

    const user = MOCK_USERS.find((u) => u.id === data.userId)
    if (!user) return null

    // Simulasi data tambahan yang hanya ada di detail
    return {
      ...user,
      bio: `${user.name} adalah ${user.role} yang bergabung sejak ${new Date(user.createdAt).toLocaleDateString('id-ID', { year: 'numeric', month: 'long' })}.`,
      lastLogin: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
      postsCount: Math.floor(Math.random() * 50) + 1,
      commentsCount: Math.floor(Math.random() * 200) + 10,
    }
  })

// Route definition - perhatikan params.userId yang otomatis typed!
export const Route = createFileRoute('/users/$userId')({
  // Loader menerima `params` - fully typed berdasarkan nama file
  loader: async ({ params }) => {
    const user = await fetchUserById({ data: { userId: params.userId } })

    // Jika user tidak ditemukan, throw notFound
    if (!user) {
      throw notFound()
    }

    return { user, loadedAt: new Date().toISOString() }
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.user.name || 'User'} - Detail` },
      { name: 'description', content: `Detail profil ${loaderData?.user.name}` },
    ],
  }),
  // notFoundComponent khusus untuk route ini
  notFoundComponent: () => (
    <div style={{ maxWidth: '500px', margin: '4rem auto', textAlign: 'center', padding: '2rem' }}>
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{':/)'}</div>
      <h2 style={{ marginBottom: '0.5rem' }}>User Tidak Ditemukan</h2>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
        ID user yang diminta tidak ada dalam database.
      </p>
      <Link
        to="/users"
        style={{
          display: 'inline-block',
          padding: '0.5rem 1.5rem',
          background: 'var(--color-primary)',
          color: '#fff',
          borderRadius: 'var(--radius-md)',
          textDecoration: 'none',
        }}
      >
        Kembali ke Daftar User
      </Link>
    </div>
  ),
  component: UserDetailPage,
})

function UserDetailPage() {
  // useLoaderData() mengembalikan data dari loader - fully typed!
  const { user, loadedAt } = Route.useLoaderData()

  // useParams() juga bisa digunakan untuk akses parameter
  const { userId } = Route.useParams()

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
        <Link to="/" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>
          Home
        </Link>
        <span>/</span>
        <Link to="/users" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>
          Users
        </Link>
        <span>/</span>
        <span style={{ color: 'var(--color-text)' }}>{user.name}</span>
      </nav>

      {/* User Profile Card */}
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
          {/* Avatar */}
          <div
            style={{
              width: '5rem',
              height: '5rem',
              borderRadius: 'var(--radius-full)',
              background: `hsl(${Number(user.id) * 72}, 60%, 65%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              color: '#fff',
              fontSize: '2rem',
              flexShrink: 0,
            }}
          >
            {user.name.charAt(0)}
          </div>

          {/* Info */}
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>
              {user.name}
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
              {user.email}
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
              {user.bio}
            </p>

            {/* Badges */}
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
              <Badge
                label={user.role}
                color={
                  user.role === 'admin'
                    ? 'var(--color-danger)'
                    : user.role === 'editor'
                      ? 'var(--color-warning)'
                      : 'var(--color-info)'
                }
              />
              <Badge
                label={user.status}
                color={
                  user.status === 'active'
                    ? 'var(--color-secondary)'
                    : user.status === 'pending'
                      ? 'var(--color-warning)'
                      : 'var(--color-text-muted)'
                }
              />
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
        <StatCard label="Posts" value={String(user.postsCount)} />
        <StatCard label="Comments" value={String(user.commentsCount)} />
        <StatCard
          label="Last Login"
          value={new Date(user.lastLogin).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
          })}
        />
      </div>

      {/* Detail Info */}
      <div
        style={{
          padding: '1.25rem',
          background: 'var(--color-bg-card)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          marginBottom: '1.5rem',
        }}
      >
        <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>
          Detail Informasi
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <InfoRow label="User ID" value={user.id} />
          <InfoRow label="Email" value={user.email} />
          <InfoRow label="Role" value={user.role} />
          <InfoRow label="Status" value={user.status} />
          <InfoRow
            label="Bergabung"
            value={new Date(user.createdAt).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          />
          <InfoRow
            label="Terakhir Diperbarui"
            value={new Date(user.updatedAt).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          />
        </div>
      </div>

      {/* Dynamic Route Explanation */}
      <div
        style={{
          padding: '1.25rem',
          background: 'var(--color-bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
        }}
      >
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>
          Bagaimana Dynamic Route Bekerja?
        </h3>
        <pre
          style={{
            fontSize: '0.8rem',
            lineHeight: 1.7,
            color: 'var(--color-text-secondary)',
            overflow: 'auto',
            marginBottom: '1rem',
          }}
        >
{`// File: src/routes/users/$userId.tsx
// URL saat ini: /users/${userId}

// 1. Parameter dari URL
const { userId } = Route.useParams()
// userId = "${userId}"

// 2. Loader menerima params secara otomatis
loader: async ({ params }) => {
  // params.userId sudah typed sebagai string
  const user = await fetchUserById(params.userId)
  return { user }
}

// 3. Link dari halaman lain:
<Link
  to="/users/$userId"
  params={{ userId: '${userId}' }}
>
  Lihat Detail
</Link>`}
        </pre>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
          Data di-load pada: {new Date(loadedAt).toLocaleTimeString('id-ID')}
        </p>
      </div>
    </div>
  )
}

// -- Sub-components --

function Badge({ label, color }: { label: string; color: string }) {
  return (
    <span
      style={{
        fontSize: '0.75rem',
        fontWeight: 600,
        padding: '0.25rem 0.75rem',
        borderRadius: 'var(--radius-full)',
        background: `color-mix(in srgb, ${color} 15%, transparent)`,
        color: color,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
      }}
    >
      {label}
    </span>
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

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '0.5rem 0',
        borderBottom: '1px solid var(--color-border)',
        fontSize: '0.85rem',
      }}
    >
      <span style={{ color: 'var(--color-text-muted)' }}>{label}</span>
      <span style={{ fontWeight: 500 }}>{value}</span>
    </div>
  )
}

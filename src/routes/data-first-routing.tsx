// ============================================================
// routes/data-first-routing.tsx - Halaman Data-First Routing
// ============================================================
// Halaman edukasi yang menjelaskan konsep "Data-First Routing"
// dari TanStack Start.
//
// Halaman ini menggunakan `loader` untuk mendemonstrasikan
// konsep tersebut secara langsung - data sudah tersedia
// SEBELUM komponen di-render.
//
// File-file yang terlibat dalam data-first routing:
//   1. routes/*.tsx             - createFileRoute + loader + beforeLoad
//   2. router.tsx               - createRouter + routeTree
//   3. features/[name]/services - createServerFn (server functions)
//   4. lib/query-client.ts      - QueryClient untuk caching
//   5. routes/__root.tsx        - Root layout (beforeLoad untuk auth guard)
// ============================================================
import { createFileRoute, Link } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

// 
// 1. SERVER FUNCTION - berjalan HANYA di server
// 
const fetchDemoData = createServerFn({ method: 'GET' }).handler(async () => {
  // Simulasi delay seperti database query
  await new Promise((r) => setTimeout(r, 200))

  return {
    serverTime: new Date().toISOString(),
    message: 'Data ini diambil dari server sebelum halaman di-render! 🚀',
    stats: {
      users: 1_234,
      activeNow: 56,
      uptime: '99.97%',
    },
  }
})

// 
// 2. ROUTE DEFINITION - loader dipanggil SEBELUM render
// 
export const Route = createFileRoute('/data-first-routing')({
  // `loader` berjalan sebelum komponen di-render
  // Data sudah ready saat component mount - NO loading spinner!
  loader: async () => {
    const data = await fetchDemoData()
    return data
  },
  head: () => ({
    meta: [
      { title: 'Data-First Routing - TanStack Start' },
      { name: 'description', content: 'Penjelasan konsep data-first routing TanStack Start' },
    ],
  }),
  component: DataFirstRoutingPage,
})

// 
// 3. COMPONENT - data sudah tersedia via useLoaderData
// 
function DataFirstRoutingPage() {
  const data = Route.useLoaderData()

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '2rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <Link to="/" style={{ fontSize: '0.875rem' }}>
          {'<'}- Kembali
        </Link>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Data-First Routing</h1>
      </div>

      {/* Live Demo Banner */}
      <div
        style={{
          padding: '1.25rem 1.5rem',
          background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
          borderRadius: 'var(--radius-lg)',
          color: '#fff',
          marginBottom: '2rem',
        }}
      >
        <p style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.5rem' }}>
          ⚡ Live Demo - Data ini di-load SEBELUM halaman render
        </p>
        <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>{data.message}</p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1rem',
            marginTop: '1rem',
          }}
        >
          <MiniStat label="Users" value={data.stats.users.toLocaleString()} />
          <MiniStat label="Online" value={String(data.stats.activeNow)} />
          <MiniStat label="Uptime" value={data.stats.uptime} />
        </div>
        <p style={{ fontSize: '0.75rem', marginTop: '1rem', opacity: 0.7 }}>
          Server Time: {data.serverTime}
        </p>
      </div>

      {/* Konsep Utama */}
      <Section title="🧠 Apa itu Data-First Routing?">
        <p>
          Data-First Routing berarti <strong>data diambil SEBELUM komponen di-render</strong>,
          bukan sesudahnya. Berbeda dengan pendekatan tradisional React yang fetch data di{' '}
          <code>useEffect</code> (yang baru berjalan setelah component mount), TanStack Start
          menjamin data sudah <strong>ready saat halaman muncul</strong>.
        </p>
      </Section>

      {/* Perbandingan */}
      <Section title="🔄 Perbandingan Pendekatan">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <CompareCard
            title="❌ Tradisional (useEffect)"
            items={[
              '1. User klik link',
              '2. Navigasi ke halaman baru',
              '3. Komponen mount (kosong)',
              '4. useEffect berjalan',
              '5. Fetch API dimulai',
              '6. Loading spinner muncul',
              '7. Data tiba -> re-render',
            ]}
            accent="var(--color-danger)"
          />
          <CompareCard
            title="✅ Data-First (loader)"
            items={[
              '1. User klik link',
              '2. Loader berjalan (fetch data)',
              '3. Data siap',
              '4. Komponen mount + render',
              '5. Data langsung tersedia',
              '- Tanpa loading spinner',
              '- Tanpa layout shift',
            ]}
            accent="var(--color-secondary)"
          />
        </div>
      </Section>

      {/* Lifecycle */}
      <Section title="⏱ Lifecycle Eksekusi">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Step num={1} title="beforeLoad" color="var(--color-warning)">
            Berjalan <strong>paling awal</strong>, berurutan dari root ke leaf.
            Digunakan untuk auth guard, redirect, atau inject context.
            Jika throw <code>redirect()</code>, proses berhenti.
          </Step>
          <Step num={2} title="loader" color="var(--color-primary)">
            Berjalan <strong>setelah</strong> semua <code>beforeLoad</code> sukses.
            Semua loader di nested routes berjalan <strong>paralel</strong> (tidak waterfall).
            Data yang di-return bisa diakses di komponen via <code>Route.useLoaderData()</code>.
          </Step>
          <Step num={3} title="component" color="var(--color-secondary)">
            Komponen baru di-render <strong>setelah</strong> loader selesai.
            Data sudah tersedia - tidak perlu loading state!
          </Step>
        </div>
      </Section>

      {/* Server Functions */}
      <Section title="🔒 Server Functions (createServerFn)">
        <p style={{ marginBottom: '1rem' }}>
          <code>createServerFn</code> mendefinisikan fungsi yang berjalan <strong>hanya di server</strong> -
          tapi bisa dipanggil dari mana saja (loader, komponen, hook).
          Code server TIDAK masuk ke client bundle.
        </p>
        <CodeBlock>{`// Definisi server function
const getUsers = createServerFn({ method: 'GET' })
  .handler(async () => {
    // Code ini HANYA berjalan di server
    // Aman akses database, env vars, file system
    return await db.users.findMany()
  })

// Panggil di loader - data ready sebelum render
export const Route = createFileRoute('/users')({
  loader: () => getUsers(),
  component: UsersPage,
})

// Atau panggil di komponen
function UsersPage() {
  const users = Route.useLoaderData()
  // users sudah ada, tanpa loading state!
}`}</CodeBlock>
      </Section>

      {/* File yang terlibat */}
      <Section title="📂 File yang Terlibat">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <FileRow
            path="src/routes/__root.tsx"
            desc="Root layout - beforeLoad untuk auth guard global, inject context ke semua child routes"
          />
          <FileRow
            path="src/routes/*.tsx"
            desc="Route files - definisi loader, beforeLoad, head, component per halaman"
          />
          <FileRow
            path="src/router.tsx"
            desc="Router config - createRouter, routeTree, scroll restoration, defaultNotFoundComponent"
          />
          <FileRow
            path="src/routeTree.gen.ts"
            desc="Auto-generated - route tree dari semua file di src/routes/, JANGAN edit manual"
          />
          <FileRow
            path="src/features/*/services/"
            desc="Server functions (createServerFn) - business logic yang berjalan di server"
          />
          <FileRow
            path="src/lib/query-client.ts"
            desc="QueryClient config - caching layer (staleTime, gcTime, retry) untuk TanStack Query"
          />
          <FileRow
            path="vite.config.ts"
            desc="Vite config - plugin @tanstack/react-start untuk server function compilation"
          />
        </div>
      </Section>

      {/* Key Takeaways */}
      <Section title="💡 Key Takeaways">
        <ul style={{ lineHeight: 2, paddingLeft: '1.25rem', color: 'var(--color-text-secondary)' }}>
          <li><code>beforeLoad</code> berjalan <strong>sequential</strong> (root ke leaf) - keep it light</li>
          <li><code>loader</code> berjalan <strong>parallel</strong> di semua nested routes - no waterfall</li>
          <li><code>createServerFn</code> = server-only code, safe to import anywhere</li>
          <li><code>Route.useLoaderData()</code> = akses data dari loader, fully typed</li>
          <li>Auth check harus di <strong>server function</strong>, bukan hanya route guard</li>
          <li>Halaman ini sendiri menggunakan <code>loader</code> - buka Network tab, lihat data di-fetch sebelum navigasi!</li>
        </ul>
      </Section>
    </div>
  )
}

//  Sub-components 

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 'var(--radius-md)', padding: '0.75rem', textAlign: 'center' }}>
      <p style={{ fontSize: '0.75rem', opacity: 0.8 }}>{label}</p>
      <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>{value}</p>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>{title}</h2>
      <div style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>{children}</div>
    </section>
  )
}

function CompareCard({ title, items, accent }: { title: string; items: string[]; accent: string }) {
  return (
    <div
      style={{
        padding: '1.25rem',
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
        borderTop: `3px solid ${accent}`,
      }}
    >
      <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.75rem', color: 'var(--color-text)' }}>
        {title}
      </h3>
      {items.map((item, i) => (
        <p key={i} style={{ fontSize: '0.85rem', marginBottom: '0.35rem' }}>
          {item}
        </p>
      ))}
    </div>
  )
}

function Step({ num, title, color, children }: { num: number; title: string; color: string; children: React.ReactNode }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: '1rem',
        padding: '1rem',
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
      }}
    >
      <div
        style={{
          width: '2.5rem',
          height: '2.5rem',
          borderRadius: 'var(--radius-full)',
          background: color,
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 700,
          fontSize: '1rem',
          flexShrink: 0,
        }}
      >
        {num}
      </div>
      <div>
        <p style={{ fontWeight: 600, marginBottom: '0.25rem', color: 'var(--color-text)' }}>
          <code>{title}</code>
        </p>
        <p style={{ fontSize: '0.85rem' }}>{children}</p>
      </div>
    </div>
  )
}

function FileRow({ path, desc }: { path: string; desc: string }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: '1rem',
        padding: '0.75rem 1rem',
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--color-border)',
        alignItems: 'flex-start',
      }}
    >
      <code
        style={{
          fontSize: '0.8rem',
          background: 'var(--color-bg-secondary)',
          padding: '0.2rem 0.5rem',
          borderRadius: 'var(--radius-sm)',
          whiteSpace: 'nowrap',
          color: 'var(--color-primary)',
          flexShrink: 0,
        }}
      >
        {path}
      </code>
      <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>{desc}</span>
    </div>
  )
}

function CodeBlock({ children }: { children: string }) {
  return (
    <pre
      style={{
        background: 'var(--color-bg-secondary)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.25rem',
        fontSize: '0.8rem',
        lineHeight: 1.7,
        overflow: 'auto',
        color: 'var(--color-text)',
      }}
    >
      <code>{children}</code>
    </pre>
  )
}

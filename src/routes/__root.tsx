/// <reference types="vite/client" />
/**
 * ============================================================
 * __root.tsx — Root Route (Layout Utama)
 * ============================================================
 * File ini adalah root dari semua route di aplikasi.
 * Semua route lain akan di-render di dalam <Outlet />.
 *
 * Di sini kita definisikan:
 *   - HTML document structure (<html>, <head>, <body>)
 *   - Meta tags (SEO)
 *   - Global CSS import
 *   - Theme toggle (dark mode)
 *   - Anti-FOUC script (prevent flash saat load)
 * ============================================================
 */
import type { ReactNode } from 'react'
import {
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
} from '@tanstack/react-router'
import { ThemeToggle } from '~/shared/components/theme-toggle'

/**
 * Inline script yang dijalankan SEBELUM React hydrate.
 * Mencegah "flash of light theme" jika user prefer dark mode.
 */
const themeInitScript = `
(function() {
  try {
    var t = localStorage.getItem('app_theme');
    var isDark = t === 'dark' || (!t || t === 'system') && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (isDark) document.documentElement.classList.add('dark');
  } catch(e) {}
})();
`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'TanStack Start — Feature-Sliced Structure' },
      {
        name: 'description',
        content: 'Project template menggunakan TanStack Start dengan folder structure Feature-Sliced Design',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
      },
    ],
  }),
  component: RootComponent,
})

function RootComponent() {
  return (
    <RootDocument>
      <ThemeToggle />
      <Outlet />
    </RootDocument>
  )
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

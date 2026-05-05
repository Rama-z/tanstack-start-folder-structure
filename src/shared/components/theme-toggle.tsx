/**
 * ============================================================
 * shared/components/theme-toggle.tsx — Theme Toggle Button
 * ============================================================
 * Tombol untuk toggle dark/light mode.
 * Menggunakan useTheme hook dari shared/hooks/.
 *
 * Animasi:
 *   - Icon rotate + scale transition
 *   - Smooth color transition
 * ============================================================
 */
import { useTheme } from '~/shared/hooks/use-theme'

export function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light Mode' : 'Dark Mode'}
      style={{
        position: 'fixed',
        top: '1.25rem',
        right: '1.25rem',
        zIndex: 50,
        width: '2.75rem',
        height: '2.75rem',
        borderRadius: 'var(--radius-full)',
        border: '1px solid var(--color-border)',
        background: 'var(--color-bg-card)',
        color: 'var(--color-text)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.25rem',
        boxShadow: 'var(--shadow-md)',
        transition: 'all 0.3s ease',
      }}
    >
      <span
        style={{
          display: 'inline-block',
          transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
          transform: isDark ? 'rotate(360deg)' : 'rotate(0deg)',
        }}
      >
        {isDark ? '☀️' : '🌙'}
      </span>
    </button>
  )
}

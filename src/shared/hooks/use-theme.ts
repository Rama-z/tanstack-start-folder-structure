/**
 * ============================================================
 * shared/hooks/use-theme.ts — Theme Hook (Dark Mode)
 * ============================================================
 * Hook untuk mengelola dark/light mode.
 *
 * Fitur:
 *   - Persist pilihan theme ke localStorage
 *   - Sync class `.dark` ke <html> element
 *   - Deteksi system preference (prefers-color-scheme)
 *   - SSR-safe (tidak akses window di server)
 * ============================================================
 */
import { useState, useEffect, useCallback } from 'react'

type Theme = 'light' | 'dark' | 'system'

const STORAGE_KEY = 'app_theme'

/**
 * Dapatkan theme yang efektif (resolved) dari preference.
 * Jika 'system', ikuti OS preference.
 */
function getResolvedTheme(theme: Theme): 'light' | 'dark' {
  if (theme !== 'system') return theme
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/**
 * Baca saved theme dari localStorage.
 */
function getSavedTheme(): Theme {
  if (typeof window === 'undefined') return 'system'
  return (localStorage.getItem(STORAGE_KEY) as Theme) || 'system'
}

/**
 * Apply theme ke DOM — tambah/hapus class `dark` di <html>
 */
function applyThemeToDOM(resolvedTheme: 'light' | 'dark') {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (resolvedTheme === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}

/**
 * useTheme — hook untuk dark mode toggling.
 *
 * @example
 * const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme()
 *
 * // Toggle antara light/dark
 * <button onClick={toggleTheme}>
 *   {resolvedTheme === 'dark' ? '🌙' : '☀️'}
 * </button>
 *
 * // Set ke mode tertentu
 * setTheme('dark')
 * setTheme('system') // ikuti OS
 */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(getSavedTheme)
  const resolvedTheme = getResolvedTheme(theme)

  // Apply on mount + when theme changes
  useEffect(() => {
    applyThemeToDOM(resolvedTheme)
  }, [resolvedTheme])

  // Listen to OS preference change (only relevant if theme === 'system')
  useEffect(() => {
    if (theme !== 'system') return

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = (e: MediaQueryListEvent) => {
      applyThemeToDOM(e.matches ? 'dark' : 'light')
    }

    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [theme])

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme)
    localStorage.setItem(STORAGE_KEY, newTheme)
  }, [])

  const toggleTheme = useCallback(() => {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark'
    setTheme(next)
  }, [resolvedTheme, setTheme])

  return {
    /** Theme preference: 'light' | 'dark' | 'system' */
    theme,
    /** Actual applied theme: 'light' | 'dark' */
    resolvedTheme,
    /** Set theme explicitly */
    setTheme,
    /** Toggle between light/dark */
    toggleTheme,
    /** Convenience boolean */
    isDark: resolvedTheme === 'dark',
  }
}

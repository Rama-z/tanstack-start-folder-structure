/**
 * ============================================================
 * shared/hooks/use-local-storage.ts — Custom Hook: useLocalStorage
 * ============================================================
 * Kegunaan folder `shared/hooks/`:
 *   Menyimpan custom React hooks yang bisa dipakai
 *   di mana saja di aplikasi. Hook di sini bersifat
 *   GENERIK (tidak terikat fitur tertentu).
 *
 * Contoh:
 *   - useLocalStorage   → persist state ke localStorage
 *   - useDebounce        → debounce sebuah value
 *   - useMediaQuery      → responsive breakpoint
 *   - useClickOutside    → detect click outside element
 *
 * Jika hook terikat pada fitur tertentu, taruh di
 * features/<feature>/hooks/ saja.
 * ============================================================
 */
import { useState, useEffect } from 'react'

/**
 * Hook untuk menyimpan state ke localStorage secara otomatis.
 *
 * @example
 * const [theme, setTheme] = useLocalStorage('theme', 'light')
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue
    try {
      const item = window.localStorage.getItem(key)
      return item ? (JSON.parse(item) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch {
      console.warn(`Failed to save "${key}" to localStorage`)
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue] as const
}

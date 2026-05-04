/**
 * ============================================================
 * shared/ui/button.tsx — Button Primitif
 * ============================================================
 * Kegunaan folder `shared/ui/`:
 *   Menyimpan komponen UI primitif / atomik yang
 *   merupakan building block paling dasar.
 *
 * Ini biasanya wrapper dari shadcn/ui atau komponen
 * dasar buatan sendiri:
 *   - Button, Input, Select, Dialog, Card, Badge, dll.
 *
 * Komponen di sini TIDAK mengandung business logic.
 * ============================================================
 */
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    background: 'var(--color-primary)',
    color: '#fff',
    border: 'none',
  },
  secondary: {
    background: 'var(--color-secondary)',
    color: '#fff',
    border: 'none',
  },
  outline: {
    background: 'transparent',
    color: 'var(--color-text)',
    border: '1px solid var(--color-border)',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--color-text)',
    border: 'none',
  },
  danger: {
    background: 'var(--color-danger)',
    color: '#fff',
    border: 'none',
  },
}

const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
  sm: { padding: '0.375rem 0.75rem', fontSize: '0.8rem' },
  md: { padding: '0.5rem 1rem', fontSize: '0.875rem' },
  lg: { padding: '0.625rem 1.25rem', fontSize: '1rem' },
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  style,
  ...props
}: ButtonProps) {
  return (
    <button
      style={{
        borderRadius: 'var(--radius-md)',
        fontWeight: 500,
        cursor: 'pointer',
        transition: 'all var(--transition-fast)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        ...variantStyles[variant],
        ...sizeStyles[size],
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  )
}

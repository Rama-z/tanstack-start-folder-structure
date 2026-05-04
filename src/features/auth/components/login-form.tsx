/**
 * ============================================================
 * features/auth/components/login-form.tsx — Login Form Component
 * ============================================================
 * Kegunaan folder `features/<feature>/components/`:
 *   Menyimpan komponen React yang KHUSUS untuk fitur ini.
 *   Komponen ini mengandung business logic fitur.
 *
 * Perbedaan dengan shared/components/:
 *   - shared/components/ → komponen generik (PageHeader, Modal)
 *   - features/components/ → komponen bisnis (LoginForm, UserTable)
 *
 * Komponen fitur biasanya:
 *   - Menggunakan hooks dari features/hooks/
 *   - Menggunakan schemas dari features/schemas/
 *   - Menggunakan UI primitif dari shared/ui/
 * ============================================================
 */
import { useState } from 'react'
import { Button } from '~/shared/ui/button'
import { loginSchema } from '../schemas/login.schema'
import type { LoginFormData } from '../schemas/login.schema'

export function LoginForm() {
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErrors({})

    // Validasi menggunakan Zod schema
    const result = loginSchema.safeParse(formData)
    if (!result.success) {
      const fieldErrors: Record<string, string> = {}
      result.error.issues.forEach((err) => {
        if (err.path[0]) fieldErrors[String(err.path[0])] = err.message
      })
      setErrors(fieldErrors)
      return
    }

    // TODO: Panggil auth service
    console.log('Login:', result.data)
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: '400px',
        padding: 'var(--spacing-xl)',
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
      }}
    >
      <h2 style={{ marginBottom: 'var(--spacing-lg)', fontSize: '1.5rem', fontWeight: 700 }}>
        Login
      </h2>

      <div style={{ marginBottom: 'var(--spacing-md)' }}>
        <label
          htmlFor="email"
          style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
          style={{
            width: '100%',
            padding: '0.5rem 0.75rem',
            borderRadius: 'var(--radius-md)',
            border: `1px solid ${errors.email ? 'var(--color-danger)' : 'var(--color-border)'}`,
            fontSize: '0.875rem',
            outline: 'none',
          }}
          placeholder="nama@email.com"
        />
        {errors.email && (
          <span style={{ fontSize: '0.75rem', color: 'var(--color-danger)' }}>{errors.email}</span>
        )}
      </div>

      <div style={{ marginBottom: 'var(--spacing-lg)' }}>
        <label
          htmlFor="password"
          style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}
        >
          Password
        </label>
        <input
          id="password"
          type="password"
          value={formData.password}
          onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
          style={{
            width: '100%',
            padding: '0.5rem 0.75rem',
            borderRadius: 'var(--radius-md)',
            border: `1px solid ${errors.password ? 'var(--color-danger)' : 'var(--color-border)'}`,
            fontSize: '0.875rem',
            outline: 'none',
          }}
          placeholder="••••••••"
        />
        {errors.password && (
          <span style={{ fontSize: '0.75rem', color: 'var(--color-danger)' }}>
            {errors.password}
          </span>
        )}
      </div>

      <Button type="submit" style={{ width: '100%', justifyContent: 'center' }}>
        Masuk
      </Button>
    </form>
  )
}

import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { useAdminAuth } from '../../context/AdminAuthContext.jsx'
import { AuthFormCard } from '../../components/auth/AuthFormCard.jsx'
import { PasswordField } from '../../components/auth/PasswordField.jsx'

const inputClass =
  'w-full rounded-lg border border-line bg-surface px-4 py-3 text-ink outline-none transition placeholder:text-muted focus:border-primary'

export default function AdminLoginPage() {
  const { isAuthenticated, login } = useAdminAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (isAuthenticated) {
    const redirectTo = location.state?.from?.pathname ?? '/admin/courses'
    return <Navigate to={redirectTo} replace />
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const ok = login(identifier, password)
    if (!ok) {
      setError('Email/username hoặc mật khẩu không đúng.')
      return
    }

    const redirectTo = location.state?.from?.pathname ?? '/admin/courses'
    navigate(redirectTo, { replace: true })
  }

  return (
    <main className="flex min-h-screen items-center bg-ink/95 px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <AuthFormCard title="Admin Login">
          <p className="mb-6 text-sm text-foreground">
            Khu vực quản trị EduPress. Học viên đăng nhập tại{' '}
            <Link to="/login" className="font-medium text-primary hover:underline">
              Login / Register
            </Link>
            .
          </p>

          {error ? (
            <p className="mb-4 rounded-lg bg-danger/10 px-4 py-3 text-sm text-danger">
              {error}
            </p>
          ) : null}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-ink">
                Email or username*
              </span>
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="admin hoặc admin@edupress.com"
                className={inputClass}
              />
            </label>

            <PasswordField
              id="admin-password"
              label="Password*"
              placeholder="Password*"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" className="btn-primary w-full py-3">
              Login
            </button>
          </form>
        </AuthFormCard>
      </div>
    </main>
  )
}

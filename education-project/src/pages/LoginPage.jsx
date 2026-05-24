import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { AuthFormCard } from '../components/auth/AuthFormCard.jsx'
import { PasswordField } from '../components/auth/PasswordField.jsx'
import { useClientAuth } from '../context/ClientAuthContext.jsx'
import { registerStudent } from '../utils/studentStore.js'

const inputClass =
  'w-full rounded-lg border border-line bg-surface px-4 py-3 text-ink outline-none transition placeholder:text-muted focus:border-primary'

export default function LoginPage() {
  const { isAuthenticated, login } = useClientAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [loginIdentifier, setLoginIdentifier] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginError, setLoginError] = useState('')

  const [registerMsg, setRegisterMsg] = useState('')
  const [registerError, setRegisterError] = useState('')
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  if (isAuthenticated) {
    const redirectTo = location.state?.from?.pathname ?? '/profile'
    return <Navigate to={redirectTo} replace />
  }

  function handleLogin(e) {
    e.preventDefault()
    setLoginError('')

    const result = login(loginIdentifier, loginPassword)
    if (!result.ok) {
      setLoginError(result.message)
      return
    }

    const redirectTo = location.state?.from?.pathname ?? '/profile'
    navigate(redirectTo, { replace: true })
  }

  function handleRegister(e) {
    e.preventDefault()
    setRegisterMsg('')
    setRegisterError('')

    const result = registerStudent({
      email,
      username,
      password,
      confirmPassword,
      fullName: username,
    })

    if (!result.ok) {
      setRegisterError(result.message)
      return
    }

    setRegisterMsg(
      'Đăng ký thành công! Tài khoản đang chờ admin xét duyệt. Bạn sẽ đăng nhập được sau khi được duyệt.',
    )
    setEmail('')
    setUsername('')
    setPassword('')
    setConfirmPassword('')
  }

  return (
    <main className="section-default bg-canvas/40">
      <div className="container-default">
        <p className="mb-6 text-center text-sm text-foreground">
          Dành cho học viên. Quản trị viên đăng nhập tại{' '}
          <Link to="/admin/login" className="font-medium text-primary hover:underline">
            Admin Login
          </Link>
          .
        </p>

        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2 lg:gap-10">
          <AuthFormCard title="Login">
            {loginError ? (
              <p className="mb-4 rounded-lg bg-danger/10 px-4 py-3 text-sm text-danger">
                {loginError}
              </p>
            ) : null}

            <form className="space-y-5" onSubmit={handleLogin}>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-ink">
                  Email or username*
                </span>
                <input
                  type="text"
                  required
                  value={loginIdentifier}
                  onChange={(e) => setLoginIdentifier(e.target.value)}
                  placeholder="Email or username*"
                  className={inputClass}
                />
              </label>

              <PasswordField
                id="login-password"
                label="Password*"
                placeholder="Password*"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />

              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-line accent-primary"
                />
                <span className="text-sm text-foreground">Remember me</span>
              </label>

              <button type="submit" className="btn-primary w-full py-3">
                Login
              </button>

              <p className="text-center text-sm">
                <Link
                  to="/forgot-password"
                  className="font-medium text-ink transition hover:text-primary"
                >
                  Lost your password?
                </Link>
              </p>
            </form>
          </AuthFormCard>

          <AuthFormCard title="Register">
            {registerMsg ? (
              <p className="mb-4 rounded-lg bg-success/10 px-4 py-3 text-sm text-success">
                {registerMsg}
              </p>
            ) : null}
            {registerError ? (
              <p className="mb-4 rounded-lg bg-danger/10 px-4 py-3 text-sm text-danger">
                {registerError}
              </p>
            ) : null}

            <form className="space-y-5" onSubmit={handleRegister}>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-ink">
                  Email*
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email*"
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-ink">
                  Username*
                </span>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username*"
                  className={inputClass}
                />
              </label>

              <PasswordField
                id="register-password"
                label="Password*"
                placeholder="Password*"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <PasswordField
                id="register-confirm-password"
                label="Confirm Password*"
                placeholder="Confirm Password*"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

              <button type="submit" className="btn-primary w-full py-3">
                Register
              </button>
            </form>
          </AuthFormCard>
        </div>
      </div>
    </main>
  )
}

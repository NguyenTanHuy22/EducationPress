import { useState } from 'react'
import { Link } from 'react-router'
import { AuthFormCard } from '../components/auth/AuthFormCard.jsx'
import { PasswordField } from '../components/auth/PasswordField.jsx'
import { resetStudentPassword } from '../utils/studentStore.js'

const inputClass =
  'w-full rounded-lg border border-line bg-surface px-4 py-3 text-ink outline-none transition placeholder:text-muted focus:border-primary'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setMessage('')
    setError('')

    const result = resetStudentPassword({ email, password, confirmPassword })

    if (!result.ok) {
      setError(result.message)
      return
    }

    setMessage('Đặt lại mật khẩu thành công. Bạn có thể đăng nhập với mật khẩu mới.')
    setEmail('')
    setPassword('')
    setConfirmPassword('')
  }

  return (
    <main className="section-default bg-canvas/40">
      <div className="container-default">
        <div className="mx-auto max-w-lg">
          <AuthFormCard title="Quên mật khẩu">
            <p className="mb-6 text-sm text-foreground">
              Nhập email đã đăng ký và mật khẩu mới. Email phải tồn tại trên hệ thống.
            </p>

            {message ? (
              <p className="mb-4 rounded-lg bg-success/10 px-4 py-3 text-sm text-success">
                {message}
              </p>
            ) : null}
            {error ? (
              <p className="mb-4 rounded-lg bg-danger/10 px-4 py-3 text-sm text-danger">
                {error}
              </p>
            ) : null}

            <form className="space-y-5" onSubmit={handleSubmit}>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-ink">Email*</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email đã đăng ký"
                  className={inputClass}
                />
              </label>

              <PasswordField
                id="forgot-password"
                label="Mật khẩu mới*"
                placeholder="Mật khẩu mới"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <PasswordField
                id="forgot-confirm-password"
                label="Xác nhận mật khẩu*"
                placeholder="Xác nhận mật khẩu"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

              <button type="submit" className="btn-primary w-full py-3">
                Đặt lại mật khẩu
              </button>

              <p className="text-center text-sm">
                <Link to="/login" className="font-medium text-primary hover:underline">
                  ← Quay lại đăng nhập
                </Link>
              </p>
            </form>
          </AuthFormCard>
        </div>
      </div>
    </main>
  )
}

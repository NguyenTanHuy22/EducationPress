import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { PasswordField } from '../components/auth/PasswordField.jsx'
import { useClientAuth } from '../context/ClientAuthContext.jsx'
import { updateStudentProfile } from '../utils/studentStore.js'

const inputClass =
  'w-full rounded-lg border border-line bg-surface px-4 py-3 text-ink outline-none transition placeholder:text-muted focus:border-primary'

export default function EditProfilePage() {
  const { student, setStudentSession } = useClientAuth()
  const navigate = useNavigate()
  const [fullName, setFullName] = useState(student.fullName)
  const [username, setUsername] = useState(student.username)
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (newPassword && newPassword !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp.')
      return
    }

    const result = updateStudentProfile(student.id, {
      fullName,
      username,
      newPassword: newPassword || undefined,
    })

    if (!result.ok) {
      setError(result.message)
      return
    }

    setStudentSession(result.student)
    navigate('/profile', { replace: true })
  }

  return (
    <main className="section-default">
      <div className="container-default max-w-3xl">
        <div className="mb-8">
          <Link to="/profile" className="text-sm font-medium text-primary hover:underline">
            ← Quay lại hồ sơ
          </Link>
          <h1 className="mt-3 text-2xl font-bold text-ink md:text-3xl">
            Cập nhật thông tin
          </h1>
          <p className="mt-2 text-sm text-foreground">
            Email không thể thay đổi. Bạn có thể đổi mật khẩu nếu cần.
          </p>
        </div>

        {error ? (
          <p className="mb-4 rounded-lg bg-danger/10 px-4 py-3 text-sm text-danger">
            {error}
          </p>
        ) : null}

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-line bg-surface p-6 md:p-8"
        >
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">Email</span>
            <input
              type="email"
              value={student.email}
              disabled
              className={`${inputClass} cursor-not-allowed bg-canvas text-muted`}
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">Họ và tên*</span>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={inputClass}
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">Username*</span>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={inputClass}
            />
          </label>

          <hr className="border-line" />

          <p className="text-sm font-semibold text-ink">Đổi mật khẩu (tùy chọn)</p>

          <PasswordField
            id="edit-new-password"
            label="Mật khẩu mới"
            placeholder="Để trống nếu không đổi"
            required={false}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <PasswordField
            id="edit-confirm-password"
            label="Xác nhận mật khẩu mới"
            placeholder="Xác nhận mật khẩu"
            required={false}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button type="submit" className="btn-primary">
            Lưu thay đổi
          </button>
        </form>
      </div>
    </main>
  )
}

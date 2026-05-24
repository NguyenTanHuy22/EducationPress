import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import {
  AdminStudentForm,
  studentToFormValues,
} from '../../components/admin/AdminStudentForm.jsx'
import { getStudentById, updateStudent } from '../../utils/studentStore.js'

export default function AdminStudentEditPage() {
  const { studentId } = useParams()
  const navigate = useNavigate()
  const student = getStudentById(studentId)
  const [values, setValues] = useState(() =>
    student ? studentToFormValues(student) : null,
  )
  const [error, setError] = useState('')

  if (!student || !values) {
    return (
      <div className="rounded-xl border border-line bg-surface p-8 text-center">
        <p className="text-foreground">Không tìm thấy học viên.</p>
        <Link to="/admin/students" className="btn-primary mt-6 inline-flex">
          Về danh sách
        </Link>
      </div>
    )
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const result = updateStudent(studentId, values)
    if (!result.ok) {
      setError(result.message)
      return
    }

    navigate('/admin/students', { replace: true })
  }

  return (
    <div>
      <div className="mb-8">
        <Link
          to="/admin/students"
          className="text-sm font-medium text-primary hover:underline"
        >
          ← Quay lại danh sách
        </Link>
        <h1 className="mt-3 text-2xl font-bold text-ink md:text-3xl">
          Sửa học viên
        </h1>
        <p className="mt-2 text-sm text-foreground">
          Cập nhật tài khoản #{studentId} — có thể đổi trạng thái duyệt.
        </p>
        <Link
          to={`/admin/students/${studentId}/courses`}
          className="mt-3 inline-block text-sm font-semibold text-primary hover:underline"
        >
          Quản lý khóa học của học viên →
        </Link>
      </div>

      <div className="max-w-xl rounded-xl border border-line bg-surface p-6 md:p-8">
        {error ? (
          <p className="mb-4 rounded-lg bg-danger/10 px-4 py-3 text-sm text-danger">
            {error}
          </p>
        ) : null}

        <AdminStudentForm
          values={values}
          onChange={setValues}
          onSubmit={handleSubmit}
          submitLabel="Lưu thay đổi"
          passwordHint="Để trống nếu không đổi mật khẩu"
        />
      </div>
    </div>
  )
}

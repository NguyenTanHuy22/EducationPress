import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import {
  AdminStudentForm,
  emptyStudentFormValues,
} from '../../components/admin/AdminStudentForm.jsx'
import { createStudent } from '../../utils/studentStore.js'

export default function AdminStudentCreatePage() {
  const navigate = useNavigate()
  const [values, setValues] = useState(emptyStudentFormValues())
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const result = createStudent(values)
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
          Thêm học viên
        </h1>
        <p className="mt-2 text-sm text-foreground">
          Tạo tài khoản học viên mới (có thể đặt trạng thái đã duyệt ngay).
        </p>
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
          submitLabel="Tạo tài khoản"
        />
      </div>
    </div>
  )
}

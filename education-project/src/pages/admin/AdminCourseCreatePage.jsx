import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import {
  AdminCourseForm,
  emptyCourseFormValues,
} from '../../components/admin/AdminCourseForm.jsx'
import { createCourse } from '../../utils/courseStore.js'

export default function AdminCourseCreatePage() {
  const navigate = useNavigate()
  const [values, setValues] = useState(emptyCourseFormValues())

  function handleSubmit(e) {
    e.preventDefault()
    createCourse(values)
    navigate('/admin/courses', { replace: true })
  }

  return (
    <div>
      <div className="mb-8">
        <Link
          to="/admin/courses"
          className="text-sm font-medium text-primary hover:underline"
        >
          ← Quay lại danh sách
        </Link>
        <h1 className="mt-3 text-2xl font-bold text-ink md:text-3xl">Tạo khóa học</h1>
        <p className="mt-2 text-sm text-foreground">
          Nhập nội dung, mô tả và mục tiêu cho khóa học mới.
        </p>
      </div>

      <div className="rounded-xl border border-line bg-surface p-6 md:p-8">
        <AdminCourseForm
          values={values}
          onChange={setValues}
          onSubmit={handleSubmit}
          submitLabel="Tạo khóa học"
        />
      </div>
    </div>
  )
}

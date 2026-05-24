import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import {
  AdminCourseForm,
  courseToFormValues,
} from '../../components/admin/AdminCourseForm.jsx'
import { getCourseByIdFromStore, updateCourse } from '../../utils/courseStore.js'

export default function AdminCourseEditPage() {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const course = getCourseByIdFromStore(courseId)
  const [values, setValues] = useState(() =>
    course ? courseToFormValues(course) : null,
  )

  if (!course || !values) {
    return (
      <div className="rounded-xl border border-line bg-surface p-8 text-center">
        <p className="text-foreground">Không tìm thấy khóa học.</p>
        <Link to="/admin/courses" className="btn-primary mt-6 inline-flex">
          Về danh sách
        </Link>
      </div>
    )
  }

  function handleSubmit(e) {
    e.preventDefault()
    updateCourse(courseId, values)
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
        <h1 className="mt-3 text-2xl font-bold text-ink md:text-3xl">
          Chỉnh sửa khóa học
        </h1>
        <p className="mt-2 text-sm text-foreground">
          Cập nhật thông tin và nội dung khóa học #{courseId}.
        </p>
      </div>

      <div className="rounded-xl border border-line bg-surface p-6 md:p-8">
        <AdminCourseForm
          values={values}
          onChange={setValues}
          onSubmit={handleSubmit}
          submitLabel="Lưu thay đổi"
        />
      </div>
    </div>
  )
}

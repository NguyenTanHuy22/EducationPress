import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getCourses } from '../../utils/courseStore.js'
import {
  adminAssignCourse,
  approveEnrollment,
  enrollmentStatusLabels,
  getStudentEnrollments,
  rejectEnrollment,
  removeEnrollment,
} from '../../utils/enrollmentStore.js'
import { getStudentById } from '../../utils/studentStore.js'

function EnrollmentStatusBadge(props) {
  const status = props.status
  const classMap = {
    pending: 'bg-warning/15 text-warning',
    approved: 'bg-success/15 text-success',
    rejected: 'bg-danger/15 text-danger',
  }

  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${classMap[status] ?? ''}`}
    >
      {enrollmentStatusLabels[status] ?? status}
    </span>
  )
}

function StudentCoursesSection(props) {
  const student = props.student
  const [refreshKey, setRefreshKey] = useState(0)
  const [selectedCourseId, setSelectedCourseId] = useState('')
  const [message, setMessage] = useState('')

  const courses = useMemo(() => getCourses(), [refreshKey])

  const enrollments = useMemo(
    () => getStudentEnrollments(student.id),
    [student.id, refreshKey],
  )

  const enrolledCourseIds = useMemo(
    () => new Set(enrollments.map((row) => row.courseId)),
    [enrollments],
  )

  const availableCourses = courses.filter((c) => !enrolledCourseIds.has(c.id))

  const enrollmentRows = useMemo(() => {
    return enrollments.map((row) => {
      const course = courses.find((c) => c.id === row.courseId)
      return { ...row, courseTitle: course?.title ?? `Khóa #${row.courseId}` }
    })
  }, [enrollments, courses])

  function refresh() {
    setRefreshKey((k) => k + 1)
  }

  function handleAssign(e) {
    e.preventDefault()
    setMessage('')

    if (!selectedCourseId) {
      setMessage('Chọn khóa học cần gán.')
      return
    }

    adminAssignCourse(student.id, selectedCourseId)
    setSelectedCourseId('')
    setMessage('Đã gán khóa học cho học viên.')
    refresh()
  }

  function handleApprove(courseId) {
    approveEnrollment(student.id, courseId)
    refresh()
  }

  function handleReject(courseId) {
    rejectEnrollment(student.id, courseId)
    refresh()
  }

  function handleRemove(courseId, courseTitle) {
    const confirmed = window.confirm(
      `Xóa đăng ký khóa "${courseTitle}" của học viên này?`,
    )
    if (!confirmed) {
      return
    }
    removeEnrollment(student.id, courseId)
    refresh()
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleAssign}
        className="flex flex-wrap items-end gap-4 rounded-xl border border-line bg-canvas/50 p-5"
      >
        <label className="min-w-[240px] flex-1">
          <span className="mb-2 block text-sm font-medium text-ink">
            Gán khóa học (duyệt ngay)
          </span>
          <select
            value={selectedCourseId}
            onChange={(e) => setSelectedCourseId(e.target.value)}
            className="w-full rounded-lg border border-line bg-surface px-4 py-3 text-ink outline-none focus:border-primary"
          >
            <option value="">— Chọn khóa học —</option>
            {availableCourses.map((course) => (
              <option key={course.id} value={course.id}>
                #{course.id} — {course.title}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="btn-primary shrink-0">
          Gán khóa học
        </button>
      </form>

      {message ? (
        <p className="rounded-lg bg-success/10 px-4 py-3 text-sm text-success">
          {message}
        </p>
      ) : null}

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-line bg-canvas text-ink">
              <tr>
                <th className="px-5 py-4 font-semibold">Khóa học</th>
                <th className="px-5 py-4 font-semibold">Ngày yêu cầu</th>
                <th className="px-5 py-4 font-semibold">Ngày duyệt</th>
                <th className="px-5 py-4 font-semibold">Trạng thái</th>
                <th className="px-5 py-4 text-right font-semibold">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {enrollmentRows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-muted">
                    Học viên chưa có đăng ký khóa học nào.
                  </td>
                </tr>
              ) : (
                enrollmentRows.map((row) => (
                  <tr
                    key={`${row.studentId}-${row.courseId}`}
                    className="border-b border-line/80 last:border-0"
                  >
                    <td className="px-5 py-4 font-medium text-ink">
                      {row.courseTitle}
                    </td>
                    <td className="px-5 py-4 text-muted">{row.requestedAt}</td>
                    <td className="px-5 py-4 text-muted">
                      {row.enrolledAt ?? '—'}
                    </td>
                    <td className="px-5 py-4">
                      <EnrollmentStatusBadge status={row.status} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap justify-end gap-2">
                        {row.status === 'pending' ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleApprove(row.courseId)}
                              className="rounded-lg bg-success/15 px-3 py-1.5 text-sm font-semibold text-success transition hover:bg-success/25"
                            >
                              Duyệt
                            </button>
                            <button
                              type="button"
                              onClick={() => handleReject(row.courseId)}
                              className="rounded-lg bg-danger/15 px-3 py-1.5 text-sm font-semibold text-danger transition hover:bg-danger/25"
                            >
                              Từ chối
                            </button>
                          </>
                        ) : null}
                        {row.status === 'rejected' ? (
                          <button
                            type="button"
                            onClick={() => handleApprove(row.courseId)}
                            className="rounded-lg bg-success/15 px-3 py-1.5 text-sm font-semibold text-success transition hover:bg-success/25"
                          >
                            Duyệt lại
                          </button>
                        ) : null}
                        <button
                          type="button"
                          onClick={() =>
                            handleRemove(row.courseId, row.courseTitle)
                          }
                          className="rounded-lg border border-danger/40 px-3 py-1.5 text-sm font-semibold text-danger transition hover:bg-danger/10"
                        >
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default function AdminStudentCoursesPage() {
  const { studentId } = useParams()
  const student = getStudentById(studentId)

  if (!student) {
    return (
      <div className="rounded-xl border border-line bg-surface p-8 text-center">
        <p className="text-foreground">Không tìm thấy học viên.</p>
        <Link to="/admin/students" className="btn-primary mt-6 inline-flex">
          Về danh sách
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <Link
          to="/admin/students"
          className="text-sm font-medium text-primary hover:underline"
        >
          ← Quay lại danh sách học viên
        </Link>
        <h1 className="mt-3 text-2xl font-bold text-ink md:text-3xl">
          Khóa học của học viên
        </h1>
        <p className="mt-2 text-sm text-foreground">
          <strong>{student.fullName}</strong> (@{student.username}) —{' '}
          {student.email}
        </p>
        <p className="mt-1 text-sm text-muted">
          Duyệt yêu cầu đăng ký khóa học hoặc gán khóa học trực tiếp.
        </p>
      </div>

      <StudentCoursesSection student={student} />
    </div>
  )
}

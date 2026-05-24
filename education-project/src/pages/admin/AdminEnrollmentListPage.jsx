import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { getCourses } from '../../utils/courseStore.js'
import { getStudents } from '../../utils/studentStore.js'
import {
  approveEnrollment,
  enrollmentStatusLabels,
  getAllEnrollmentsForAdmin,
  rejectEnrollment,
  removeEnrollment,
} from '../../utils/enrollmentStore.js'

const filters = [
  { id: 'pending', label: 'Chờ duyệt' },
  { id: 'all', label: 'Tất cả' },
  { id: 'approved', label: 'Đã duyệt' },
  { id: 'rejected', label: 'Từ chối' },
]

function StatusBadge(props) {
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

export default function AdminEnrollmentListPage() {
  const [filter, setFilter] = useState('pending')
  const [refreshKey, setRefreshKey] = useState(0)

  const rows = useMemo(() => {
    const students = getStudents()
    const courses = getCourses()
    let list = getAllEnrollmentsForAdmin()

    if (filter !== 'all') {
      list = list.filter((row) => row.status === filter)
    }

    return list.map((row) => {
      const student = students.find((s) => s.id === row.studentId)
      const course = courses.find((c) => c.id === row.courseId)
      return {
        ...row,
        studentName: student?.fullName ?? `Học viên #${row.studentId}`,
        studentUsername: student?.username ?? '',
        courseTitle: course?.title ?? `Khóa #${row.courseId}`,
      }
    })
  }, [filter, refreshKey])

  const pendingCount = useMemo(
    () => getAllEnrollmentsForAdmin().filter((r) => r.status === 'pending').length,
    [refreshKey],
  )

  function refresh() {
    setRefreshKey((k) => k + 1)
  }

  function handleApprove(row) {
    approveEnrollment(row.studentId, row.courseId)
    refresh()
  }

  function handleReject(row) {
    rejectEnrollment(row.studentId, row.courseId)
    refresh()
  }

  function handleRemove(row) {
    const confirmed = window.confirm(
      `Xóa đăng ký "${row.courseTitle}" của ${row.studentName}?`,
    )
    if (!confirmed) {
      return
    }
    removeEnrollment(row.studentId, row.courseId)
    refresh()
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-ink md:text-3xl">
          Đăng ký khóa học
        </h1>
        <p className="mt-2 text-sm text-foreground">
          Quản lý và duyệt yêu cầu đăng ký khóa học của học viên.
          {pendingCount > 0 ? (
            <span className="ml-1 font-semibold text-warning">
              ({pendingCount} chờ duyệt)
            </span>
          ) : null}
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              filter === item.id
                ? 'bg-primary text-surface'
                : 'border border-line bg-surface text-foreground hover:border-primary hover:text-primary'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] text-left text-sm">
            <thead className="border-b border-line bg-canvas text-ink">
              <tr>
                <th className="px-5 py-4 font-semibold">Học viên</th>
                <th className="px-5 py-4 font-semibold">Khóa học</th>
                <th className="px-5 py-4 font-semibold">Ngày yêu cầu</th>
                <th className="px-5 py-4 font-semibold">Trạng thái</th>
                <th className="px-5 py-4 text-right font-semibold">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-muted">
                    Không có đăng ký trong bộ lọc này.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr
                    key={`${row.studentId}-${row.courseId}`}
                    className="border-b border-line/80 last:border-0"
                  >
                    <td className="px-5 py-4">
                      <p className="font-medium text-ink">{row.studentName}</p>
                      <p className="text-xs text-muted">@{row.studentUsername}</p>
                      <Link
                        to={`/admin/students/${row.studentId}/courses`}
                        className="mt-1 inline-block text-xs font-semibold text-primary hover:underline"
                      >
                        Quản lý khóa học →
                      </Link>
                    </td>
                    <td className="px-5 py-4 text-foreground">{row.courseTitle}</td>
                    <td className="px-5 py-4 text-muted">{row.requestedAt}</td>
                    <td className="px-5 py-4">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap justify-end gap-2">
                        {row.status === 'pending' ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleApprove(row)}
                              className="rounded-lg bg-success/15 px-3 py-1.5 text-sm font-semibold text-success transition hover:bg-success/25"
                            >
                              Duyệt
                            </button>
                            <button
                              type="button"
                              onClick={() => handleReject(row)}
                              className="rounded-lg bg-danger/15 px-3 py-1.5 text-sm font-semibold text-danger transition hover:bg-danger/25"
                            >
                              Từ chối
                            </button>
                          </>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => handleRemove(row)}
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

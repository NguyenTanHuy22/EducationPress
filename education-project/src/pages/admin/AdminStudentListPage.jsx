import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { getStudentStatusLabels } from '../../api/api_data.js'
import {
  approveStudent,
  deleteStudent,
  getStudents,
  rejectStudent,
} from '../../utils/studentStore.js'
import { getPendingEnrollmentCount } from '../../utils/enrollmentStore.js'

const filters = [
  { id: 'all', label: 'Tất cả' },
  { id: 'pending', label: 'Chờ duyệt' },
  { id: 'approved', label: 'Đã duyệt' },
  { id: 'rejected', label: 'Từ chối' },
]

function StatusBadge(props) {
  const status = props.status
  const studentStatusLabels = getStudentStatusLabels()
  const classMap = {
    pending: 'bg-warning/15 text-warning',
    approved: 'bg-success/15 text-success',
    rejected: 'bg-danger/15 text-danger',
  }

  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${classMap[status] ?? ''}`}
    >
      {studentStatusLabels[status] ?? status}
    </span>
  )
}

export default function AdminStudentListPage() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState('all')
  const [refreshKey, setRefreshKey] = useState(0)

  const students = useMemo(() => {
    const list = getStudents()
    if (filter === 'all') {
      return list
    }
    return list.filter((s) => s.status === filter)
  }, [filter, refreshKey])

  const pendingCount = useMemo(
    () => getStudents().filter((s) => s.status === 'pending').length,
    [refreshKey],
  )

  const pendingEnrollmentCount = useMemo(
    () => getPendingEnrollmentCount(),
    [refreshKey],
  )

  function refresh() {
    setRefreshKey((k) => k + 1)
  }

  function handleDelete(student) {
    const confirmed = window.confirm(
      `Xóa tài khoản "${student.fullName}" (@${student.username})?`,
    )
    if (!confirmed) {
      return
    }
    deleteStudent(student.id)
    refresh()
  }

  function handleApprove(studentId) {
    approveStudent(studentId)
    refresh()
  }

  function handleReject(studentId) {
    rejectStudent(studentId)
    refresh()
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink md:text-3xl">Quản lý học viên</h1>
          <p className="mt-2 text-sm text-foreground">
            Xét duyệt đăng ký, thêm, sửa hoặc xóa tài khoản học viên.
            {pendingCount > 0 ? (
              <span className="ml-1 font-semibold text-warning">
                ({pendingCount} tài khoản chờ duyệt)
              </span>
            ) : null}
            {pendingEnrollmentCount > 0 ? (
              <span className="ml-1 font-semibold text-warning">
                ({pendingEnrollmentCount} đăng ký khóa chờ duyệt)
              </span>
            ) : null}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {pendingEnrollmentCount > 0 ? (
            <Link
              to="/admin/enrollments"
              className="rounded-full border border-warning bg-warning/10 px-4 py-2 text-sm font-semibold text-warning transition hover:bg-warning/20"
            >
              Duyệt đăng ký khóa ({pendingEnrollmentCount})
            </Link>
          ) : null}
          <Link to="/admin/students/new" className="btn-primary">
            + Thêm học viên
          </Link>
        </div>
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
          <table className="w-full min-w-[880px] text-left text-sm">
            <thead className="border-b border-line bg-canvas text-ink">
              <tr>
                <th className="px-5 py-4 font-semibold">ID</th>
                <th className="px-5 py-4 font-semibold">Họ tên</th>
                <th className="px-5 py-4 font-semibold">Username</th>
                <th className="px-5 py-4 font-semibold">Email</th>
                <th className="px-5 py-4 font-semibold">Trạng thái</th>
                <th className="px-5 py-4 font-semibold">Ngày tạo</th>
                <th className="px-5 py-4 text-right font-semibold">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-muted">
                    Không có học viên trong bộ lọc này.
                  </td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr
                    key={student.id}
                    className="border-b border-line/80 last:border-0"
                  >
                    <td className="px-5 py-4 text-muted">#{student.id}</td>
                    <td className="px-5 py-4 font-medium text-ink">
                      {student.fullName}
                    </td>
                    <td className="px-5 py-4 text-foreground">@{student.username}</td>
                    <td className="px-5 py-4 text-foreground">{student.email}</td>
                    <td className="px-5 py-4">
                      <StatusBadge status={student.status} />
                    </td>
                    <td className="px-5 py-4 text-muted">{student.createdAt}</td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap justify-end gap-2">
                        {student.status === 'pending' ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleApprove(student.id)}
                              className="rounded-lg bg-success/15 px-3 py-1.5 text-sm font-semibold text-success transition hover:bg-success/25"
                            >
                              Duyệt
                            </button>
                            <button
                              type="button"
                              onClick={() => handleReject(student.id)}
                              className="rounded-lg bg-danger/15 px-3 py-1.5 text-sm font-semibold text-danger transition hover:bg-danger/25"
                            >
                              Từ chối
                            </button>
                          </>
                        ) : null}
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/admin/students/${student.id}/courses`)
                          }
                          className="rounded-lg border border-primary/40 px-3 py-1.5 text-sm font-semibold text-primary transition hover:bg-primary/10"
                        >
                          Khóa học
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/admin/students/${student.id}/edit`)
                          }
                          className="rounded-lg border border-line px-3 py-1.5 text-sm font-semibold text-ink transition hover:border-primary hover:text-primary"
                        >
                          Sửa
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(student)}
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

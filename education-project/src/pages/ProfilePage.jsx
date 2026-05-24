import { Link } from 'react-router'
import { getStudentStatusLabels } from '../api/api_data.js'
import { useClientAuth } from '../context/ClientAuthContext.jsx'

function InfoRow(props) {
  return (
    <div className="flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-sm font-medium text-muted">{props.label}</span>
      <span className="text-base text-ink">{props.value}</span>
    </div>
  )
}

export default function ProfilePage() {
  const { student } = useClientAuth()
  const studentStatusLabels = getStudentStatusLabels()

  return (
    <main className="section-default">
      <div className="container-default max-w-3xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-ink md:text-3xl">Thông tin cá nhân</h1>
            <p className="mt-2 text-sm text-foreground">
              Xem thông tin tài khoản của bạn.
            </p>
          </div>
          <Link to="/profile/edit" className="btn-primary inline-flex">
            Chỉnh sửa
          </Link>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6 md:p-8">
          <InfoRow label="Họ và tên" value={student.fullName} />
          <InfoRow label="Username" value={student.username} />
          <InfoRow label="Email" value={student.email} />
          <InfoRow
            label="Trạng thái"
            value={studentStatusLabels[student.status] ?? student.status}
          />
          <InfoRow label="Ngày tạo tài khoản" value={student.createdAt} />
        </div>

        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            to="/my-courses"
            className="text-sm font-semibold text-primary hover:underline"
          >
            Khóa học đã đăng ký →
          </Link>
        </div>
      </div>
    </main>
  )
}

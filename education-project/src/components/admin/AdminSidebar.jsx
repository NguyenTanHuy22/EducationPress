import { NavLink } from 'react-router'

const courseNav = [
  { label: 'Danh sách khóa học', path: '/admin/courses', end: true },
  { label: 'Tạo khóa học', path: '/admin/courses/new', end: false },
]

const studentNav = [
  { label: 'Quản lý học viên', path: '/admin/students', end: true },
  { label: 'Đăng ký khóa học', path: '/admin/enrollments', end: true },
  { label: 'Thêm học viên', path: '/admin/students/new', end: false },
]

function NavItem(props) {
  const item = props.item

  return (
    <NavLink
      to={item.path}
      end={item.end}
      className={({ isActive }) =>
        `rounded-lg px-4 py-3 text-[15px] font-semibold transition ${
          isActive
            ? 'bg-primary text-surface'
            : 'text-surface/85 hover:bg-surface/10 hover:text-surface'
        }`
      }
    >
      {item.label}
    </NavLink>
  )
}

export function AdminSidebar() {
  return (
    <aside className="flex w-full shrink-0 flex-col bg-ink text-surface lg:w-64">
      <div className="border-b border-surface/10 px-6 py-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-surface/60">
          EduPress
        </p>
        <p className="mt-1 text-lg font-bold">Admin Panel</p>
      </div>

      <nav className="flex flex-1 flex-col gap-6 p-4">
        <div>
          <p className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-surface/50">
            Khóa học
          </p>
          <div className="flex flex-col gap-1">
            {courseNav.map((item) => (
              <NavItem key={item.path} item={item} />
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-surface/50">
            Học viên
          </p>
          <div className="flex flex-col gap-1">
            {studentNav.map((item) => (
              <NavItem key={item.path} item={item} />
            ))}
          </div>
        </div>
      </nav>
    </aside>
  )
}

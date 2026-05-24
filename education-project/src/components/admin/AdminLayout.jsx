import { Link, Outlet, useNavigate } from 'react-router'
import { useAdminAuth } from '../../context/AdminAuthContext.jsx'
import { AdminSidebar } from './AdminSidebar.jsx'

export function AdminLayout() {
  const { admin, logout } = useAdminAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-canvas">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <AdminSidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-surface px-6 py-4">
            <div>
              <p className="text-sm text-muted">Xin chào</p>
              <p className="font-bold text-ink">{admin?.displayName ?? 'Admin'}</p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/"
                className="text-sm font-medium text-foreground transition hover:text-primary"
              >
                Về trang chủ
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink transition hover:border-primary hover:text-primary"
              >
                Đăng xuất
              </button>
            </div>
          </header>

          <main className="flex-1 p-6 md:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}

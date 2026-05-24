import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import logo from '../../assets/logo.png'
import { useClientAuth } from '../../context/ClientAuthContext.jsx'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Courses', path: '/courses' },
  { label: 'Blog' },
  { label: 'Page', hasArrow: true },
  { label: 'LearnPress Add-On' },
  { label: 'Premium Theme' },
]

function getInitials(fullName) {
  const parts = String(fullName).trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) {
    return '?'
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase()
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

function ChevronIcon(props) {
  const open = props.open

  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-4 w-4 shrink-0 text-muted transition-transform ${open ? 'rotate-180' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M6 9l6 6 6-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function UserAccountMenu() {
  const { student, logout } = useClientAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    if (!open) {
      return undefined
    }

    function handlePointerDown(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false)
      }
    }

    function handleEscape(e) {
      if (e.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  function handleLogout() {
    setOpen(false)
    logout()
    navigate('/login', { replace: true })
  }

  const initials = getInitials(student.fullName)

  return (
    <div ref={rootRef} className="relative hidden lg:block">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex max-w-[220px] items-center gap-2.5 rounded-full border border-line bg-surface py-1.5 pl-1.5 pr-3 transition hover:border-primary/50 hover:shadow-sm"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-surface">
          {initials}
        </span>
        <span className="min-w-0 truncate text-left text-sm font-semibold text-ink">
          {student.fullName}
        </span>
        <ChevronIcon open={open} />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-line bg-surface py-1 shadow-lg"
        >
          <div className="border-b border-line px-4 py-3">
            <p className="truncate text-sm font-semibold text-ink">{student.fullName}</p>
            <p className="truncate text-xs text-muted">@{student.username}</p>
          </div>

          <Link
            role="menuitem"
            to="/profile"
            onClick={() => setOpen(false)}
            className="block px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-canvas hover:text-primary"
          >
            Hồ sơ
          </Link>
          <Link
            role="menuitem"
            to="/my-courses"
            onClick={() => setOpen(false)}
            className="block px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-canvas hover:text-primary"
          >
            Khóa học của tôi
          </Link>

          <div className="my-1 border-t border-line" />

          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className="block w-full px-4 py-2.5 text-left text-sm font-semibold text-primary transition hover:bg-primary/10"
          >
            Đăng xuất
          </button>
        </div>
      ) : null}
    </div>
  )
}

export function MainHeader() {
  const { isAuthenticated } = useClientAuth()

  return (
    <header className="border-b border-line bg-white">
      <div className="container-default flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Link to="/">
            <img src={logo} alt="logo" />
          </Link>
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) =>
            item.path ? (
              <NavLink
                key={item.label}
                to={item.path}
                className={({ isActive }) =>
                  `px-5 py-8 text-[16px] font-semibold transition ${
                    isActive
                      ? 'bg-line text-primary'
                      : 'text-foreground hover:bg-line/40 hover:text-primary'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ) : (
              <a
                key={item.label}
                href="#"
                className="px-5 py-8 text-[16px] font-semibold text-foreground transition hover:bg-line/40 hover:text-primary"
              >
                <span className="inline-flex items-center gap-1">
                  {item.label}
                  {item.hasArrow ? <span className="text-xs text-muted">▼</span> : null}
                </span>
              </a>
            ),
          )}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          {isAuthenticated ? (
            <UserAccountMenu />
          ) : (
            <Link
              to="/login"
              className="hidden text-[18px] font-semibold text-ink lg:inline-flex cursor-pointer hover:text-primary"
            >
              Login / Register
            </Link>
          )}
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary/45 text-xl text-primary"
            aria-label="Search"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <circle
                cx="11"
                cy="11"
                r="7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path d="M16.5 16.5L21 21" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}

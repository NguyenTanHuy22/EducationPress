import { createContext, useContext, useMemo, useState } from 'react'
import { verifyAdminLogin } from '../api/api_data.js'

const STORAGE_KEY = 'edupress_admin_session'

const AdminAuthContext = createContext(null)

function readSession() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AdminAuthProvider(props) {
  const children = props.children
  const [admin, setAdmin] = useState(readSession)

  const value = useMemo(
    () => ({
      admin,
      isAuthenticated: Boolean(admin),
      login(identifier, password) {
        const user = verifyAdminLogin(identifier, password)
        if (!user) {
          return false
        }
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(user))
        setAdmin(user)
        return true
      },
      logout() {
        sessionStorage.removeItem(STORAGE_KEY)
        setAdmin(null)
      },
    }),
    [admin],
  )

  return (
    <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
  )
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext)
  if (!context) {
    throw new Error('useAdminAuth must be used within AdminAuthProvider')
  }
  return context
}

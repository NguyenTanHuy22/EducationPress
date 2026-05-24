import { createContext, useContext, useMemo, useState } from 'react'
import {
  getStudentById,
  toSafeStudent,
  verifyStudentLogin,
} from '../utils/studentStore.js'

const STORAGE_KEY = 'edupress_student_session'

const ClientAuthContext = createContext(null)

function readSession() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function ClientAuthProvider(props) {
  const children = props.children
  const [student, setStudent] = useState(readSession)

  const value = useMemo(
    () => ({
      student,
      isAuthenticated: Boolean(student),
      login(identifier, password) {
        const result = verifyStudentLogin(identifier, password)
        if (!result.ok) {
          return result
        }
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(result.student))
        setStudent(result.student)
        return { ok: true }
      },
      logout() {
        sessionStorage.removeItem(STORAGE_KEY)
        setStudent(null)
      },
      refreshStudent() {
        if (!student?.id) {
          return
        }
        const latest = getStudentById(student.id)
        const safe = toSafeStudent(latest)
        if (safe) {
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify(safe))
          setStudent(safe)
        }
      },
      setStudentSession(nextStudent) {
        const safe = toSafeStudent(nextStudent)
        if (safe) {
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify(safe))
          setStudent(safe)
        }
      },
    }),
    [student],
  )

  return (
    <ClientAuthContext.Provider value={value}>
      {children}
    </ClientAuthContext.Provider>
  )
}

export function useClientAuth() {
  const context = useContext(ClientAuthContext)
  if (!context) {
    throw new Error('useClientAuth must be used within ClientAuthProvider')
  }
  return context
}

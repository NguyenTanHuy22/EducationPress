const STORAGE_KEY = 'edupress_students_v1'

let seedStudents = []

export function registerStudentSeed(students, options = {}) {
  const { force = false } = options
  seedStudents = students
  if (typeof localStorage === 'undefined') {
    return
  }
  if (force || !localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
  }
}

export function getStudents() {
  if (typeof localStorage === 'undefined') {
    return [...seedStudents]
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      return JSON.parse(raw)
    }
  } catch {
    /* ignore */
  }

  return [...seedStudents]
}

function saveStudents(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

function normalizeKey(value) {
  return String(value).trim().toLowerCase()
}

function findDuplicate(list, payload, excludeId) {
  const email = normalizeKey(payload.email)
  const username = normalizeKey(payload.username)

  return list.find((student) => {
    if (excludeId && student.id === excludeId) {
      return false
    }
    return (
      normalizeKey(student.email) === email ||
      normalizeKey(student.username) === username
    )
  })
}

export function findStudentByEmail(email) {
  const key = normalizeKey(email)
  return getStudents().find((s) => normalizeKey(s.email) === key) ?? null
}

export function findStudentByIdentifier(identifier) {
  const key = normalizeKey(identifier)
  return (
    getStudents().find(
      (s) =>
        normalizeKey(s.email) === key || normalizeKey(s.username) === key,
    ) ?? null
  )
}

export function toSafeStudent(student) {
  if (!student) {
    return null
  }
  const { password: _password, ...safe } = student
  return safe
}

/** Đăng nhập học viên — email/username + mật khẩu, tài khoản đã duyệt */
export function verifyStudentLogin(identifier, password) {
  const student = findStudentByIdentifier(identifier)

  if (!student) {
    return { ok: false, message: 'Tài khoản không tồn tại.' }
  }

  if (student.password !== password) {
    return { ok: false, message: 'Email/username hoặc mật khẩu không đúng.' }
  }

  if (student.status === 'pending') {
    return {
      ok: false,
      message: 'Tài khoản đang chờ admin duyệt. Vui lòng thử lại sau.',
    }
  }

  if (student.status === 'rejected') {
    return { ok: false, message: 'Tài khoản đã bị từ chối. Liên hệ admin.' }
  }

  return { ok: true, student: toSafeStudent(student) }
}

/** Quên mật khẩu — email phải tồn tại */
export function resetStudentPassword(payload) {
  const student = findStudentByEmail(payload.email)

  if (!student) {
    return { ok: false, message: 'Email chưa có trên hệ thống.' }
  }

  if (payload.password !== payload.confirmPassword) {
    return { ok: false, message: 'Mật khẩu xác nhận không khớp.' }
  }

  if (!payload.password?.trim()) {
    return { ok: false, message: 'Vui lòng nhập mật khẩu mới.' }
  }

  return updateStudent(student.id, {
    ...student,
    password: payload.password,
  })
}

/** Cập nhật hồ sơ client — không đổi email */
export function updateStudentProfile(studentId, payload) {
  const id = Number(studentId)
  const list = getStudents()
  const current = list.find((s) => s.id === id)

  if (!current) {
    return { ok: false, message: 'Không tìm thấy tài khoản.' }
  }

  const username = payload.username?.trim()
  const duplicateUsername = list.find(
    (s) => s.id !== id && normalizeKey(s.username) === normalizeKey(username),
  )

  if (duplicateUsername) {
    return { ok: false, message: 'Username đã được sử dụng.' }
  }

  const updated = {
    ...current,
    username,
    fullName: payload.fullName?.trim() || username,
    password: payload.newPassword?.trim() ? payload.newPassword : current.password,
  }

  const next = list.map((s) => (s.id === id ? updated : s))
  saveStudents(next)
  return { ok: true, student: toSafeStudent(updated) }
}

export function getStudentById(studentId) {
  const id = Number(studentId)
  return getStudents().find((s) => s.id === id) ?? null
}

/** Đăng ký từ trang client — mặc định chờ duyệt */
export function registerStudent(payload) {
  const list = getStudents()

  if (findStudentByEmail(payload.email)) {
    return { ok: false, message: 'Email đã có trên hệ thống.' }
  }

  if (findDuplicate(list, payload)) {
    return { ok: false, message: 'Username đã tồn tại.' }
  }

  if (payload.password !== payload.confirmPassword) {
    return { ok: false, message: 'Mật khẩu xác nhận không khớp.' }
  }

  const nextId = list.reduce((max, s) => Math.max(max, s.id), 0) + 1
  const student = {
    id: nextId,
    username: payload.username.trim(),
    email: payload.email.trim(),
    password: payload.password,
    fullName: payload.fullName?.trim() || payload.username.trim(),
    status: 'pending',
    createdAt: new Date().toISOString().slice(0, 10),
  }

  saveStudents([...list, student])
  return { ok: true, student }
}

export function createStudent(payload) {
  const list = getStudents()

  if (findDuplicate(list, payload)) {
    return { ok: false, message: 'Email hoặc username đã tồn tại.' }
  }

  const nextId = list.reduce((max, s) => Math.max(max, s.id), 0) + 1
  const student = {
    id: nextId,
    username: payload.username.trim(),
    email: payload.email.trim(),
    password: payload.password || 'student123',
    fullName: payload.fullName.trim(),
    status: payload.status || 'approved',
    createdAt: new Date().toISOString().slice(0, 10),
  }

  saveStudents([...list, student])
  return { ok: true, student }
}

export function updateStudent(studentId, payload) {
  const id = Number(studentId)
  const list = getStudents()
  const index = list.findIndex((s) => s.id === id)

  if (index === -1) {
    return { ok: false, message: 'Không tìm thấy học viên.' }
  }

  if (findDuplicate(list, payload, id)) {
    return { ok: false, message: 'Email hoặc username đã tồn tại.' }
  }

  const current = list[index]
  const updated = {
    ...current,
    username: payload.username.trim(),
    email: payload.email.trim(),
    fullName: payload.fullName.trim(),
    status: payload.status,
    password: payload.password?.trim() ? payload.password : current.password,
  }

  const next = [...list]
  next[index] = updated
  saveStudents(next)
  return { ok: true, student: updated }
}

export function approveStudent(studentId) {
  const student = getStudentById(studentId)
  if (!student) {
    return false
  }
  return updateStudent(studentId, { ...student, status: 'approved' }).ok
}

export function rejectStudent(studentId) {
  const student = getStudentById(studentId)
  if (!student) {
    return false
  }
  return updateStudent(studentId, { ...student, status: 'rejected' }).ok
}

export function deleteStudent(studentId) {
  const id = Number(studentId)
  const list = getStudents()
  const next = list.filter((s) => s.id !== id)

  if (next.length === list.length) {
    return false
  }

  saveStudents(next)
  return true
}

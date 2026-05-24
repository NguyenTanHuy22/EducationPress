const STORAGE_KEY = 'edupress_enrollments_v1'

let seedEnrollments = []

export const enrollmentStatusLabels = {
  pending: 'Chờ duyệt',
  approved: 'Đã duyệt',
  rejected: 'Từ chối',
}

export function registerEnrollmentSeed(enrollments, options = {}) {
  const { force = false } = options
  seedEnrollments = enrollments
  if (typeof localStorage === 'undefined') {
    return
  }
  if (force || !localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(enrollments))
  }
}

function getAllEnrollmentsRaw() {
  if (typeof localStorage === 'undefined') {
    return [...seedEnrollments]
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      return JSON.parse(raw)
    }
  } catch {
    /* ignore */
  }

  return [...seedEnrollments]
}

function normalizeEnrollment(row) {
  const status = row.status ?? 'approved'
  return {
    ...row,
    studentId: Number(row.studentId),
    courseId: Number(row.courseId),
    status,
    requestedAt:
      row.requestedAt ??
      row.enrolledAt ??
      new Date().toISOString().slice(0, 10),
    enrolledAt: status === 'approved' ? row.enrolledAt ?? row.requestedAt : null,
  }
}

function getAllEnrollments() {
  return getAllEnrollmentsRaw().map(normalizeEnrollment)
}

function saveEnrollments(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

function findEnrollmentIndex(list, studentId, courseId) {
  const sid = Number(studentId)
  const cid = Number(courseId)
  return list.findIndex((row) => row.studentId === sid && row.courseId === cid)
}

export function getEnrollment(studentId, courseId) {
  const sid = Number(studentId)
  const cid = Number(courseId)
  const row = getAllEnrollments().find(
    (item) => item.studentId === sid && item.courseId === cid,
  )
  return row ?? null
}

/** Học viên đã được admin duyệt khóa học */
export function isStudentEnrolled(studentId, courseId) {
  const row = getEnrollment(studentId, courseId)
  return row?.status === 'approved'
}

export function getEnrolledCourseIds(studentId) {
  const sid = Number(studentId)
  return getAllEnrollments()
    .filter((row) => row.studentId === sid && row.status === 'approved')
    .map((row) => row.courseId)
}

export function getStudentEnrollments(studentId) {
  const sid = Number(studentId)
  return getAllEnrollments().filter((row) => row.studentId === sid)
}

export function getPendingEnrollments() {
  return getAllEnrollments().filter((row) => row.status === 'pending')
}

export function getPendingEnrollmentCount() {
  return getPendingEnrollments().length
}

export function getAllEnrollmentsForAdmin() {
  return getAllEnrollments()
}

/** Học viên gửi yêu cầu đăng ký khóa học — chờ admin duyệt */
export function requestCourseEnrollment(studentId, courseId) {
  const sid = Number(studentId)
  const cid = Number(courseId)
  const list = getAllEnrollmentsRaw()
  const index = findEnrollmentIndex(list, sid, cid)

  if (index !== -1) {
    const current = normalizeEnrollment(list[index])
    if (current.status === 'approved') {
      return { ok: false, message: 'Bạn đã đăng ký khóa học này.' }
    }
    if (current.status === 'pending') {
      return {
        ok: false,
        message: 'Yêu cầu đăng ký đang chờ admin duyệt.',
      }
    }

    const next = [...list]
    next[index] = {
      ...list[index],
      studentId: sid,
      courseId: cid,
      status: 'pending',
      requestedAt: new Date().toISOString().slice(0, 10),
      enrolledAt: null,
    }
    saveEnrollments(next)
    return { ok: true, status: 'pending' }
  }

  const row = {
    studentId: sid,
    courseId: cid,
    status: 'pending',
    requestedAt: new Date().toISOString().slice(0, 10),
    enrolledAt: null,
  }

  saveEnrollments([...list, row])
  return { ok: true, status: 'pending' }
}

/** @deprecated — dùng requestCourseEnrollment */
export function enrollStudentInCourse(studentId, courseId) {
  return requestCourseEnrollment(studentId, courseId)
}

export function approveEnrollment(studentId, courseId) {
  const sid = Number(studentId)
  const cid = Number(courseId)
  const list = getAllEnrollmentsRaw()
  const index = findEnrollmentIndex(list, sid, cid)

  if (index === -1) {
    return { ok: false, message: 'Không tìm thấy đăng ký.' }
  }

  const today = new Date().toISOString().slice(0, 10)
  const next = [...list]
  next[index] = {
    ...list[index],
    studentId: sid,
    courseId: cid,
    status: 'approved',
    enrolledAt: today,
    requestedAt: list[index].requestedAt ?? today,
  }
  saveEnrollments(next)
  return { ok: true }
}

export function rejectEnrollment(studentId, courseId) {
  const sid = Number(studentId)
  const cid = Number(courseId)
  const list = getAllEnrollmentsRaw()
  const index = findEnrollmentIndex(list, sid, cid)

  if (index === -1) {
    return { ok: false, message: 'Không tìm thấy đăng ký.' }
  }

  const next = [...list]
  next[index] = {
    ...list[index],
    studentId: sid,
    courseId: cid,
    status: 'rejected',
    enrolledAt: null,
  }
  saveEnrollments(next)
  return { ok: true }
}

export function removeEnrollment(studentId, courseId) {
  const sid = Number(studentId)
  const cid = Number(courseId)
  const list = getAllEnrollmentsRaw()
  const next = list.filter(
    (row) => !(Number(row.studentId) === sid && Number(row.courseId) === cid),
  )

  if (next.length === list.length) {
    return false
  }

  saveEnrollments(next)
  return true
}

/** Admin gán khóa học trực tiếp (đã duyệt) */
export function adminAssignCourse(studentId, courseId) {
  const sid = Number(studentId)
  const cid = Number(courseId)
  const list = getAllEnrollmentsRaw()
  const index = findEnrollmentIndex(list, sid, cid)
  const today = new Date().toISOString().slice(0, 10)

  if (index !== -1) {
    const next = [...list]
    next[index] = {
      ...list[index],
      studentId: sid,
      courseId: cid,
      status: 'approved',
      enrolledAt: today,
      requestedAt: list[index].requestedAt ?? today,
    }
    saveEnrollments(next)
    return { ok: true }
  }

  saveEnrollments([
    ...list,
    {
      studentId: sid,
      courseId: cid,
      status: 'approved',
      requestedAt: today,
      enrolledAt: today,
    },
  ])
  return { ok: true }
}

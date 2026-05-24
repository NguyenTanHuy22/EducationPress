import {
  countCurriculumLessons,
  enrichCourseWithCurriculum,
  sanitizeCurriculumForSave,
} from './courseCurriculum.js'

const STORAGE_KEY = 'edupress_courses_v1'

let seedCourses = []

export function registerCourseSeed(courses, options = {}) {
  const { force = false } = options
  seedCourses = courses
  if (typeof localStorage === 'undefined') {
    return
  }
  if (force || !localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(courses))
  }
}

export function getCourses() {
  if (typeof localStorage === 'undefined') {
    return [...seedCourses]
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      return JSON.parse(raw)
    }
  } catch {
    /* ignore */
  }

  return [...seedCourses]
}

function saveCourses(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

export function getCourseByIdFromStore(courseId) {
  const id = Number(courseId)
  const course = getCourses().find((c) => c.id === id) ?? null
  return course ? enrichCourseWithCurriculum(course) : null
}

function curriculumFromPayload(payload, courseHint = {}) {
  const base = payload.curriculum ?? courseHint.curriculum
  return sanitizeCurriculumForSave(base, {
    title: payload.title ?? courseHint.title,
    description: payload.description ?? courseHint.description,
    objectives: payload.objectives ?? courseHint.objectives,
  })
}

export function createCourse(payload) {
  const list = getCourses()
  const nextId = list.reduce((max, c) => Math.max(max, c.id), 0) + 1

  const curriculum = curriculumFromPayload(payload)
  const lessonTotal = countCurriculumLessons(curriculum)

  const course = {
    id: nextId,
    categoryId: Number(payload.categoryId),
    imageKey: payload.imageKey || 'featuredcourses_img01',
    title: payload.title.trim(),
    author: 'Admin',
    duration: payload.duration.trim() || '2 Weeks',
    studentCount: Number(payload.studentCount) || 0,
    originalPrice: payload.originalPrice?.trim() || null,
    currentPrice: payload.currentPrice.trim() || 'Free',
    isFeatured: Boolean(payload.isFeatured),
    instructor: 'Admin',
    filterCategories: payload.filterCategories ?? ['shop'],
    level: payload.level || 'beginner',
    reviewStars: Number(payload.reviewStars) || 5,
    description: payload.description?.trim() ?? '',
    objectives: payload.objectives?.trim() ?? '',
    curriculum,
    lessonCount: lessonTotal || Number(payload.lessonCount) || 1,
    quizCount: Number(payload.quizCount) || 3,
  }

  saveCourses([...list, course])
  return course
}

export function updateCourse(courseId, payload) {
  const id = Number(courseId)
  const list = getCourses()
  const index = list.findIndex((c) => c.id === id)

  if (index === -1) {
    return null
  }

  const current = list[index]
  const curriculum = curriculumFromPayload(payload, current)
  const lessonTotal = countCurriculumLessons(curriculum)

  const updated = {
    ...current,
    categoryId: Number(payload.categoryId),
    imageKey: payload.imageKey || current.imageKey,
    title: payload.title.trim(),
    duration: payload.duration.trim() || current.duration,
    studentCount: Number(payload.studentCount) ?? current.studentCount,
    originalPrice: payload.originalPrice?.trim() || null,
    currentPrice: payload.currentPrice.trim() || current.currentPrice,
    isFeatured: Boolean(payload.isFeatured),
    level: payload.level || current.level,
    reviewStars: Number(payload.reviewStars) ?? current.reviewStars,
    description: payload.description?.trim() ?? '',
    objectives: payload.objectives?.trim() ?? '',
    curriculum,
    lessonCount: lessonTotal || Number(payload.lessonCount) || current.lessonCount,
    quizCount: Number(payload.quizCount) ?? current.quizCount,
  }

  const next = [...list]
  next[index] = updated
  saveCourses(next)
  return updated
}

export function deleteCourse(courseId) {
  const id = Number(courseId)
  const list = getCourses()
  const next = list.filter((c) => c.id !== id)

  if (next.length === list.length) {
    return false
  }

  saveCourses(next)
  return true
}

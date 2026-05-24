import { fetchEducationApiRecord } from './api.js'
import { getCourses, getCourseByIdFromStore } from '../utils/courseStore.js'
import {
  countCurriculumLessons,
  getCourseCurriculum,
} from '../utils/courseCurriculum.js'
import { getCourseImageUrlFromRegistry, getCustomCourseImageUrl } from '../utils/courseImageRegistry.js'

let cached = null
let cachedAuth = null

const levelLabels = {
  beginner: 'Beginner',
  intermediate: 'Intermidiate',
  expert: 'Expert',
  all: 'All levels',
}

/** Gọi 1 lần trong main.jsx trước khi render */
export async function loadApiData() {
  const record = await fetchEducationApiRecord()
  cached = record.data
  cachedAuth = record.auth ?? null
  return cached
}

/**
 * iconKey (vd: "cate_ic01") → media.categoryIcons → "/cate_ic01.png"
 * Hàm đồng bộ — CategoryCard dùng trực tiếp cho img src
 */
export function getCategoryIconUrl(iconKey) {
  const icons = cached?.media?.categoryIcons ?? {}
  return icons[iconKey] ?? icons.cate_ic01 ?? '/cate_ic01.png'
}

export function getCategories() {
  return cached?.categories ?? []
}

export function getCoursesFromApi() {
  return cached?.courses ?? []
}

/**
 * imageKey → API media.courseImages, fallback registry (upload admin + mặc định)
 */
export function getCourseImageUrl(imageKey) {
  const custom = getCustomCourseImageUrl(imageKey)
  if (custom) {
    return custom
  }

  const images = cached?.media?.courseImages ?? {}
  return (
    images[imageKey] ??
    getCourseImageUrlFromRegistry(imageKey) ??
    '/featuredcourses_img01.jpg'
  )
}

/**
 * imageKey (vd: "latestarticles_img01") → media.articleImages → "/latestarticles_img01.jpg"
 */
export function getArticleImageUrl(imageKey) {
  const images = cached?.media?.articleImages ?? {}
  return (
    images[imageKey] ??
    images.latestarticles_img01 ??
    '/latestarticles_img01.jpg'
  )
}

function getCategoryName(categoryId) {
  return getCategories().find((c) => c.id === categoryId)?.name ?? ''
}

export function getCategoryById(categoryId) {
  return getCategories().find((c) => c.id === categoryId)
}

/** Khóa học từ store (đã nạp API trong main.jsx, admin có thể sửa thêm) */
export function getCourseById(courseId) {
  return getCourseByIdFromStore(courseId)
}

function mapCourseWithCategory(course) {
  return {
    ...course,
    categoryName: getCategoryName(course.categoryId),
  }
}

/** Toàn bộ khóa học — trang /courses, my-courses */
export function getAllCourses() {
  return getCourses().map(mapCourseWithCategory)
}

/** Chi tiết khóa học — curriculum + tên danh mục từ API categories */
export function getCourseDetail(courseId) {
  const course = getCourseById(courseId)
  if (!course) {
    return null
  }

  const curriculum = getCourseCurriculum(course)
  const lessonCount = countCurriculumLessons(curriculum) || course.lessonCount || 0

  return {
    ...course,
    curriculum,
    categoryName: getCategoryName(course.categoryId),
    levelLabel: levelLabels[course.level] ?? 'All levels',
    lessonCount,
    quizCount: course.quizCount ?? 3,
  }
}

/** Khóa học isFeatured — store + tên danh mục API */
export function getFeaturedCourses() {
  return getCourses()
    .filter((course) => course.isFeatured)
    .map(mapCourseWithCategory)
}

export function getArticlesFromApi() {
  return cached?.articles ?? []
}

export function getStatsFromApi() {
  return cached?.stats ?? []
}

export function getFeedbacksFromApi() {
  return cached?.feedbacks ?? []
}

/** API không trả password — gắn mật khẩu demo để đăng nhập */
const studentPasswordByEmail = {
  'learner01@edupress.com': 'student123',
  'learner02@edupress.com': 'student123',
  'newstudent@mail.com': 'student123',
}

const defaultStudentPassword = 'student123'

export function getStudentsFromApi() {
  return (cached?.students ?? []).map((student) => ({
    ...student,
    password:
      studentPasswordByEmail[String(student.email).toLowerCase()] ??
      defaultStudentPassword,
  }))
}

export function getEnrollmentsFromApi() {
  return cached?.enrollments ?? []
}

/**
 * Khối auth từ API (admin + student loginExample).
 * record.auth — cùng cấp với record.data, không nằm trong data.
 */
export function getAuthorsFromApi() {
  return cachedAuth
}

/** Hồ sơ giảng viên / admin trên tab Admin của trang chi tiết khóa */
export function getCourseAdminProfile() {
  return (
    cached?.courseAdminProfile ?? {
      name: 'Admin',
      avatarInitials: 'AD',
      shortBio: '',
      extendedBio: '',
    }
  )
}

/** Đăng nhập admin theo auth.admin.loginExample trên API */
export function verifyAdminLogin(identifier, password) {
  const loginExample = cachedAuth?.admin?.loginExample
  const request = loginExample?.request
  const responseUser = loginExample?.response?.data

  if (!request || !responseUser) {
    return null
  }

  const key = String(identifier).trim().toLowerCase()
  const email = String(request.identifier).toLowerCase()
  const username = String(responseUser.username ?? 'admin').toLowerCase()

  const isMatch = email === key || username === key

  if (!isMatch || request.password !== password) {
    return null
  }

  return responseUser
}

export function getCourseFaqs() {
  return cached?.courseFaqs ?? []
}

export function getCourseReviews() {
  return cached?.courseReviews ?? []
}

export function getCourseReviewsSummary() {
  return (
    cached?.courseReviewsSummary ?? {
      average: 0,
      totalRatings: '0',
      breakdown: [],
    }
  )
}

export function getCourseTabDummyContent() {
  return cached?.courseTabDummyContent ?? { overview: '' }
}

function isFreePrice(currentPrice) {
  return String(currentPrice).trim().toLowerCase() === 'free'
}

/** Nhãn mặc định khi API chưa có courseListFilters (price / review / level) */
const defaultCourseListFilterDefs = {
  prices: [
    { id: 'all', label: 'All' },
    { id: 'free', label: 'Free' },
    { id: 'paid', label: 'Paid' },
  ],
  reviews: [
    { id: 5, label: '5 stars' },
    { id: 4, label: '4 stars' },
    { id: 3, label: '3 stars' },
    { id: 2, label: '2 stars' },
    { id: 1, label: '1 star' },
  ],
  levels: [
    { id: 'all', label: 'All levels' },
    { id: 'beginner', label: 'Beginner' },
    { id: 'intermediate', label: 'Intermidiate' },
    { id: 'expert', label: 'Expert' },
  ],
}

function buildCategoryFiltersFromTopCategories(courses) {
  return getCategories().map((cat) => {
    const count = courses.filter(
      (course) => Number(course.categoryId) === Number(cat.id),
    ).length

    return {
      id: cat.id,
      label: cat.name,
      count: count > 0 ? count : (cat.courseCount ?? 0),
    }
  })
}

function buildCourseListFiltersFromCourses(courses, defs) {
  const categories = buildCategoryFiltersFromTopCategories(courses)
  const total = courses.length
  const freeCount = courses.filter((c) => isFreePrice(c.currentPrice)).length
  const paidCount = total - freeCount

  const prices = defs.prices.map((item) => {
    if (item.id === 'all') {
      return { ...item, count: total }
    }
    if (item.id === 'free') {
      return { ...item, count: freeCount }
    }
    if (item.id === 'paid') {
      return { ...item, count: paidCount }
    }
    return { ...item, count: 0 }
  })

  const reviews = defs.reviews.map((item) => {
    const n = courses.filter((c) => c.reviewStars === item.id).length
    return { ...item, count: `(${n})` }
  })

  const levelCounts = { all: total, beginner: 0, intermediate: 0, expert: 0 }
  for (const course of courses) {
    const level = course.level ?? 'all'
    if (level in levelCounts && level !== 'all') {
      levelCounts[level] += 1
    }
  }

  const levels = defs.levels.map((item) => ({
    ...item,
    count: levelCounts[item.id] ?? 0,
  }))

  return { categories, prices, reviews, levels }
}
export function getCourseListFilters() {
  const courses = getCourses()
  const apiDefs = cached?.courseListFilters

  const defs = {
    prices:
      apiDefs?.prices?.map(({ id, label }) => ({ id, label })) ??
      defaultCourseListFilterDefs.prices,
    reviews:
      apiDefs?.reviews?.map(({ id, label }) => ({ id, label })) ??
      defaultCourseListFilterDefs.reviews,
    levels:
      apiDefs?.levels?.map(({ id, label }) => ({ id, label })) ??
      defaultCourseListFilterDefs.levels,
  }

  return buildCourseListFiltersFromCourses(courses, defs)
}

export function getStudentStatusLabels() {
  return (
    cached?.studentStatusLabels ?? {
      pending: 'Chờ duyệt',
      approved: 'Đã duyệt',
      rejected: 'Từ chối',
    }
  )
}

/** Fallback khi MindX API chưa có khối `footer` */
const defaultFooter = {
  brand: {
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  getHelpLinks: [
    { id: 1, label: 'Contact Us', href: '#' },
    { id: 2, label: 'Latest Articles', href: '/' },
    { id: 3, label: 'FAQ', href: '#' },
  ],
  programLinks: [
    { id: 1, label: 'Art & Design', href: '#' },
    { id: 2, label: 'Business', href: '#' },
    { id: 3, label: 'IT & Software', href: '#' },
    { id: 4, label: 'Languages', href: '#' },
    { id: 5, label: 'Programming', href: '#' },
  ],
  contact: {
    address: 'Beside BBCC Tower, Mymensingh, Bangladesh',
    tel: '+123 45 67 8910',
    mail: 'yourmail@info.com',
  },
  socialLinks: [
    { id: 1, iconKey: 'ft_ic01', label: 'Facebook', href: '#' },
    { id: 2, iconKey: 'ft_ic02', label: 'Pinterest', href: '#' },
    { id: 3, iconKey: 'ft_ic03', label: 'X', href: '#' },
    { id: 4, iconKey: 'ft_ic04', label: 'Instagram', href: '#' },
    { id: 5, iconKey: 'ft_ic05', label: 'YouTube', href: '#' },
  ],
  copyright: 'Copyright © 2024 LearnPress LMS | Powered by ThimPress',
}

const defaultFooterSocialIcons = {
  ft_ic01: '/ft_ic01.svg',
  ft_ic02: '/ft_ic02.svg',
  ft_ic03: '/ft_ic03.svg',
  ft_ic04: '/ft_ic04.svg',
  ft_ic05: '/ft_ic05.svg',
}

function getFooterData() {
  const api = cached?.footer ?? {}
  return {
    brand: api.brand ?? defaultFooter.brand,
    getHelpLinks:
      api.getHelpLinks?.length > 0 ? api.getHelpLinks : defaultFooter.getHelpLinks,
    programLinks:
      api.programLinks?.length > 0 ? api.programLinks : defaultFooter.programLinks,
    contact: {
      ...defaultFooter.contact,
      ...api.contact,
    },
    socialLinks:
      api.socialLinks?.length > 0 ? api.socialLinks : defaultFooter.socialLinks,
    copyright: api.copyright || defaultFooter.copyright,
  }
}

export function getFooterBrand() {
  return getFooterData().brand
}

export function getFooterGetHelpLinks() {
  return getFooterData().getHelpLinks
}

export function getFooterProgramLinks() {
  const apiLinks = cached?.footer?.programLinks
  if (apiLinks?.length > 0) {
    return apiLinks
  }

  const categories = getCategories()
  if (categories.length > 0) {
    return categories.map((cat) => ({
      id: cat.id,
      label: cat.name,
      href: '/courses',
    }))
  }

  return defaultFooter.programLinks
}

export function getFooterContact() {
  return getFooterData().contact
}

export function getFooterSocialLinks() {
  return getFooterData().socialLinks
}

export function getFooterCopyright() {
  return getFooterData().copyright
}

export function getFooterSocialIconUrl(iconKey) {
  const icons = {
    ...defaultFooterSocialIcons,
    ...(cached?.media?.footerSocialIcons ?? {}),
  }
  return icons[iconKey] ?? icons.ft_ic01 ?? '/ft_ic01.svg'
}

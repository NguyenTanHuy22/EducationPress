/** Ảnh mặc định — tách file tránh import vòng với api_data */
const DEFAULT_COURSE_IMAGES = {
  featuredcourses_img01: '/featuredcourses_img01.jpg',
  featuredcourses_img02: '/featuredcourses_img02.jpg',
  featuredcourses_img03: '/featuredcourses_img03.jpg',
  featuredcourses_img04: '/featuredcourses_img04.jpg',
  featuredcourses_img05: '/featuredcourses_img05.jpg',
  featuredcourses_img06: '/featuredcourses_img06.jpg',
}

const STORAGE_KEY = 'edupress_custom_course_images'

/** Gộp ảnh mặc định + ảnh đã upload (localStorage) */
export function getCourseImageRegistry() {
  let custom = {}

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      custom = JSON.parse(raw)
    }
  } catch {
    custom = {}
  }

  return { ...DEFAULT_COURSE_IMAGES, ...custom }
}

/** Dùng trên site public và admin */
export function getCourseImageUrl(imageKey) {
  return getCourseImageUrlFromRegistry(imageKey)
}

export function registerUploadedCourseImage(imageKey, publicPath) {
  const custom = { ...getCustomCourseImages(), [imageKey]: publicPath }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(custom))
}

function getCustomCourseImages() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export function getCourseImageUrlFromRegistry(imageKey) {
  const registry = getCourseImageRegistry()
  return registry[imageKey] ?? registry.featuredcourses_img01
}

/** Ảnh admin upload — ưu tiên hơn URL từ API */
export function getCustomCourseImageUrl(imageKey) {
  return getCustomCourseImages()[imageKey] ?? null
}

import {
  courseCurriculumIntro,
  courseCurriculumModules,
} from '../data/curriculumDefaults.js'

const DEFAULT_VIDEO_URL = 'https://www.youtube.com/embed/ScMzIvxBSi4'

function nextId(items) {
  if (!items?.length) {
    return 1
  }
  return items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1
}

export function cloneDefaultCurriculum() {
  return {
    intro: courseCurriculumIntro,
    modules: courseCurriculumModules.map((module) => ({
      ...module,
      lessons: module.lessons.map((lesson) => ({ ...lesson })),
    })),
  }
}

export function emptyCurriculum() {
  return {
    intro: '',
    modules: [
      {
        id: 1,
        title: 'Chương 1',
        duration: '10 Mins',
        lessons: [
          {
            id: 1,
            title: 'Bài học 1',
            duration: '10:00',
            videoUrl: DEFAULT_VIDEO_URL,
            hasPreview: true,
            isLocked: false,
          },
        ],
      },
    ],
  }
}

function enrichModuleStats(module) {
  const lessons = module.lessons ?? []
  return {
    ...module,
    lessonCount: lessons.length,
    duration: module.duration || `${Math.max(lessons.length * 10, 10)} Mins`,
    lessons,
  }
}

function formatTextField(value, fallback, trimText) {
  if (value == null || value === '') {
    return fallback
  }
  return trimText ? value.trim() : value
}

/** Chuẩn hóa curriculum — mặc định không trim để form admin gõ được khoảng trắng */
export function normalizeCurriculum(curriculum, course = {}, options = {}) {
  const trimText = options.trimText === true

  if (!curriculum?.modules?.length) {
    return buildCurriculumFromCourse(course, { trimText })
  }

  const modules = curriculum.modules.map((module, moduleIndex) => {
    const moduleId = module.id ?? moduleIndex + 1
    const lessons = (module.lessons ?? []).map((lesson, lessonIndex) => ({
      id: lesson.id ?? lessonIndex + 1,
      title: formatTextField(
        lesson.title,
        `Bài học ${lessonIndex + 1}`,
        trimText,
      ),
      duration: formatTextField(lesson.duration, '10:00', trimText),
      videoUrl: formatTextField(lesson.videoUrl, DEFAULT_VIDEO_URL, trimText),
      hasPreview: Boolean(lesson.hasPreview),
      isLocked: Boolean(lesson.isLocked),
      isActive: Boolean(lesson.isActive),
    }))

    return enrichModuleStats({
      ...module,
      id: moduleId,
      title: formatTextField(
        module.title,
        `Chương ${moduleIndex + 1}`,
        trimText,
      ),
      lessons,
    })
  })

  const introSource =
    curriculum.intro != null && curriculum.intro !== ''
      ? curriculum.intro
      : course.description != null && course.description !== ''
        ? course.description
        : courseCurriculumIntro

  return {
    intro: trimText ? introSource.trim() : introSource,
    modules,
  }
}

/** Gọi khi lưu khóa học — trim khoảng trắng thừa đầu/cuối */
export function sanitizeCurriculumForSave(curriculum, course = {}) {
  return normalizeCurriculum(curriculum, course, { trimText: true })
}

export function buildCurriculumFromCourse(course, options = {}) {
  const trimText = options.trimText === true
  const intro =
    course.description?.trim() ||
    course.objectives?.trim() ||
    courseCurriculumIntro

  const moduleTitle = course.title
    ? `Nội dung: ${course.title}`
    : 'Nội dung khóa học'

  return normalizeCurriculum(
    {
      intro,
      modules: [
        {
          id: 1,
          title: moduleTitle,
          duration: '10 Mins',
          lessons: [
            {
              id: 1,
              title: course.title || 'Bài học giới thiệu',
              duration: '10:00',
              videoUrl: DEFAULT_VIDEO_URL,
              hasPreview: true,
              isLocked: false,
            },
          ],
        },
      ],
    },
    course,
    options,
  )
}

export function getCourseCurriculum(course) {
  if (!course) {
    return cloneDefaultCurriculum()
  }
  return normalizeCurriculum(course.curriculum, course, { trimText: true })
}

export function countCurriculumLessons(curriculum) {
  return (curriculum?.modules ?? []).reduce(
    (sum, module) => sum + (module.lessons?.length ?? 0),
    0,
  )
}

export function enrichCourseWithCurriculum(course) {
  const curriculum = getCourseCurriculum(course)
  const lessonCount = countCurriculumLessons(curriculum)

  return {
    ...course,
    curriculum,
    lessonCount: lessonCount || course.lessonCount || 0,
  }
}

export function addCurriculumModule(curriculum) {
  const modules = [...(curriculum.modules ?? [])]
  const id = nextId(modules)

  modules.push({
    id,
    title: `Chương ${id}`,
    duration: '10 Mins',
    lessons: [
      {
        id: 1,
        title: 'Bài học mới',
        duration: '10:00',
        videoUrl: DEFAULT_VIDEO_URL,
        hasPreview: false,
        isLocked: true,
      },
    ],
  })

  return normalizeCurriculum({ ...curriculum, modules })
}

export function removeCurriculumModule(curriculum, moduleId) {
  const modules = (curriculum.modules ?? []).filter(
    (module) => Number(module.id) !== Number(moduleId),
  )

  if (modules.length === 0) {
    return emptyCurriculum()
  }

  return normalizeCurriculum({ ...curriculum, modules })
}

export function addLessonToModule(curriculum, moduleId) {
  const modules = (curriculum.modules ?? []).map((module) => {
    if (Number(module.id) !== Number(moduleId)) {
      return module
    }

    const lessons = [...(module.lessons ?? [])]
    lessons.push({
      id: nextId(lessons),
      title: 'Bài học mới',
      duration: '10:00',
      videoUrl: DEFAULT_VIDEO_URL,
      hasPreview: false,
      isLocked: true,
    })

    return { ...module, lessons }
  })

  return normalizeCurriculum({ ...curriculum, modules })
}

export function removeLessonFromModule(curriculum, moduleId, lessonId) {
  const modules = (curriculum.modules ?? []).map((module) => {
    if (Number(module.id) !== Number(moduleId)) {
      return module
    }

    const lessons = (module.lessons ?? []).filter(
      (lesson) => Number(lesson.id) !== Number(lessonId),
    )

    return { ...module, lessons: lessons.length ? lessons : module.lessons }
  })

  return normalizeCurriculum({ ...curriculum, modules })
}

export function updateCurriculumModule(curriculum, moduleId, patch) {
  const modules = (curriculum.modules ?? []).map((module) =>
    Number(module.id) === Number(moduleId) ? { ...module, ...patch } : module,
  )
  return normalizeCurriculum({ ...curriculum, modules })
}

export function updateCurriculumLesson(curriculum, moduleId, lessonId, patch) {
  const modules = (curriculum.modules ?? []).map((module) => {
    if (Number(module.id) !== Number(moduleId)) {
      return module
    }

    const lessons = (module.lessons ?? []).map((lesson) =>
      Number(lesson.id) === Number(lessonId) ? { ...lesson, ...patch } : lesson,
    )

    return { ...module, lessons }
  })

  return normalizeCurriculum({ ...curriculum, modules })
}

export { DEFAULT_VIDEO_URL }

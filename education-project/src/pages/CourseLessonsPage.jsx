import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { getCourseDetail } from '../api/api_data.js'
import { useClientAuth } from '../context/ClientAuthContext.jsx'
import { isStudentEnrolled } from '../utils/enrollmentStore.js'
import {
  DEFAULT_VIDEO_URL,
  getCourseCurriculum,
} from '../utils/courseCurriculum.js'

function ChevronIcon(props) {
  const open = props.open

  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-4 w-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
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

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-primary" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M10 8.5v7l6-3.5-6-3.5z" fill="currentColor" />
    </svg>
  )
}

function CurriculumModule(props) {
  const module = props.module
  const isOpen = props.isOpen
  const onToggle = props.onToggle
  const activeLessonId = props.activeLessonId
  const onSelectLesson = props.onSelectLesson

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <button
        type="button"
        onClick={onToggle}
        className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition ${
          isOpen ? 'text-primary' : 'text-ink'
        }`}
      >
        <span className="inline-flex min-w-0 items-center gap-3">
          <ChevronIcon open={isOpen} />
          <span className="text-base font-bold md:text-[17px]">{module.title}</span>
        </span>
        <span className="shrink-0 text-right text-sm text-muted">
          <span className="block font-medium">{module.lessonCount} Lessons</span>
          <span>{module.duration}</span>
        </span>
      </button>

      {isOpen ? (
        <ul className="border-t border-line px-3 pb-3 pt-1">
          {module.lessons.map((lesson) => {
            const lessonKey = `${module.id}-${lesson.id}`
            const isActive = activeLessonId === lessonKey

            return (
              <li key={lessonKey} className="border-b border-line/60 last:border-b-0">
                <button
                  type="button"
                  onClick={() => onSelectLesson(lessonKey, lesson)}
                  className={`flex w-full items-center gap-3 px-2 py-3 text-left transition hover:bg-canvas/80 ${
                    isActive ? 'bg-primary/5' : ''
                  }`}
                >
                  <PlayIcon />
                  <span
                    className={`min-w-0 flex-1 text-sm md:text-[15px] ${
                      isActive ? 'font-semibold text-primary' : 'text-ink'
                    }`}
                  >
                    {lesson.title}
                  </span>
                  <span className="shrink-0 text-sm text-muted">{lesson.duration}</span>
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}

function LessonsContent(props) {
  const course = props.course
  const curriculum = getCourseCurriculum(course)

  const unlockedModules = curriculum.modules.map((module) => ({
    ...module,
    lessons: module.lessons.map((lesson) => ({
      ...lesson,
      isLocked: false,
    })),
  }))

  const firstModule = unlockedModules[0]
  const firstLesson = firstModule?.lessons[0]
  const defaultLessonKey =
    firstModule && firstLesson ? `${firstModule.id}-${firstLesson.id}` : null

  const [openModuleId, setOpenModuleId] = useState(firstModule?.id ?? null)
  const [activeLessonId, setActiveLessonId] = useState(defaultLessonKey)
  const [activeLesson, setActiveLesson] = useState(firstLesson ?? null)

  function handleSelectLesson(lessonKey, lesson) {
    setActiveLessonId(lessonKey)
    setActiveLesson(lesson)
  }

  const videoUrl = activeLesson?.videoUrl || DEFAULT_VIDEO_URL

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div>
        <p className="text-[15px] leading-relaxed text-foreground md:text-[16px]">
          {curriculum.intro}
        </p>
        <p className="mt-2 text-sm font-medium text-success">
          Bạn đã đăng ký khóa học — tất cả bài học đã được mở khóa.
        </p>

        <div className="mt-6 space-y-4">
          {unlockedModules.map((module) => (
            <CurriculumModule
              key={module.id}
              module={module}
              isOpen={openModuleId === module.id}
              onToggle={() =>
                setOpenModuleId((current) => (current === module.id ? null : module.id))
              }
              activeLessonId={activeLessonId}
              onSelectLesson={handleSelectLesson}
            />
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-4 md:p-6">
        <h2 className="text-lg font-bold text-ink">
          {activeLesson?.title ?? 'Chọn bài học'}
        </h2>
        {activeLesson ? (
          <>
            <p className="mt-1 text-sm text-muted">Thời lượng: {activeLesson.duration}</p>
            <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl bg-ink">
              <iframe
                title={activeLesson.title}
                src={videoUrl}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </>
        ) : (
          <p className="mt-4 text-sm text-muted">Chọn một bài học bên trái để xem video.</p>
        )}
      </div>
    </div>
  )
}

export default function CourseLessonsPage() {
  const { courseId } = useParams()
  const { student } = useClientAuth()
  const course = getCourseDetail(courseId)
  const enrolled = isStudentEnrolled(student.id, courseId)

  if (!course) {
    return (
      <main className="section-default">
        <div className="container-default text-center">
          <h1 className="text-2xl font-bold text-ink">Không tìm thấy khóa học</h1>
          <Link to="/my-courses" className="btn-primary mt-6 inline-flex">
            Về danh sách
          </Link>
        </div>
      </main>
    )
  }

  if (!enrolled) {
    return (
      <main className="section-default">
        <div className="container-default max-w-xl text-center">
          <h1 className="text-2xl font-bold text-ink">Không có quyền truy cập</h1>
          <p className="mt-3 text-foreground">
            Bạn cần đăng ký khóa học trước khi xem bài học.
          </p>
          <Link to={`/courses/${course.id}`} className="btn-primary mt-6 inline-flex">
            Xem khóa học
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="section-default">
      <div className="container-default">
        <div className="mb-8">
          <Link
            to={`/my-courses/${course.id}`}
            className="text-sm font-medium text-primary hover:underline"
          >
            ← {course.title}
          </Link>
          <h1 className="mt-3 text-2xl font-bold text-ink md:text-3xl">Bài học / Video</h1>
          <p className="mt-2 text-sm text-foreground">
            Nội dung curriculum đã mở khóa cho học viên đã đăng ký.
          </p>
        </div>

        <LessonsContent course={course} />
      </div>
    </main>
  )
}

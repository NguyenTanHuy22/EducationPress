import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router'
import {
  getCourseAdminProfile,
  getCourseDetail,
  getCourseFaqs,
  getCourseReviews,
  getCourseReviewsSummary,
  getCourseTabDummyContent,
  getFooterSocialIconUrl,
  getFooterSocialLinks,
} from '../api/api_data.js'
import { getCourseCurriculum } from '../utils/courseCurriculum.js'
import { Pagination } from '../components/ui/Pagination.jsx'
import { CourseDetailHero } from '../components/courses/CourseDetailHero.jsx'
import { CourseDetailSidebar } from '../components/courses/CourseDetailSidebar.jsx'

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

function LessonDocIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-muted" aria-hidden="true">
      <path
        d="M8 4h8l4 4v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M16 4v4h4M9 13h6M9 17h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-muted" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path
        d="M8 12.5l2.5 2.5L16 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-muted" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

function CurriculumModule(props) {
  const module = props.module
  const isOpen = props.isOpen
  const onToggle = props.onToggle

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
          {module.lessons.map((lesson) => (
            <li
              key={lesson.id}
              className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line/60 px-2 py-3 last:border-b-0 sm:flex-nowrap"
            >
              <LessonDocIcon />
              <span
                className={`min-w-0 flex-1 text-sm md:text-[15px] ${
                  lesson.isActive ? 'font-medium text-primary' : 'text-ink'
                }`}
              >
                {lesson.title}
              </span>
              {lesson.hasPreview ? (
                <button
                  type="button"
                  className="shrink-0 rounded bg-info px-3 py-1 text-xs font-semibold text-surface"
                >
                  Preview
                </button>
              ) : null}
              <span className="shrink-0 text-sm text-muted">{lesson.duration}</span>
              <span className="shrink-0">
                {lesson.isLocked ? <LockIcon /> : <CheckIcon />}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

function CurriculumTabContent(props) {
  const course = props.course
  const curriculum = getCourseCurriculum(course)
  const modules = curriculum.modules
  const [openModuleId, setOpenModuleId] = useState(modules[0]?.id ?? null)

  function handleToggle(moduleId) {
    setOpenModuleId((current) => (current === moduleId ? null : moduleId))
  }

  return (
    <div>
      <p className="text-[15px] leading-relaxed text-foreground md:text-[16px]">
        {curriculum.intro}
      </p>

      <div className="mt-6 space-y-4">
        {modules.map((module) => (
          <CurriculumModule
            key={module.id}
            module={module}
            isOpen={openModuleId === module.id}
            onToggle={() => handleToggle(module.id)}
          />
        ))}
      </div>
    </div>
  )
}

function FaqItem(props) {
  const item = props.item
  const isOpen = props.isOpen
  const onToggle = props.onToggle

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <button
        type="button"
        onClick={onToggle}
        className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition ${
          isOpen ? 'text-primary' : 'text-ink'
        }`}
      >
        <span className="text-base font-bold md:text-[17px]">{item.question}</span>
        <ChevronIcon open={isOpen} />
      </button>

      {isOpen ? (
        <div className="border-t border-line px-5 pb-5 pt-1">
          <p className="text-[15px] leading-relaxed text-foreground">{item.answer}</p>
        </div>
      ) : null}
    </div>
  )
}

function FaqsTabContent() {
  const courseFaqs = getCourseFaqs()
  const [openFaqId, setOpenFaqId] = useState(courseFaqs[1]?.id ?? null)

  function handleToggle(faqId) {
    setOpenFaqId((current) => (current === faqId ? null : faqId))
  }

  return (
    <div className="space-y-4">
      {courseFaqs.map((item) => (
        <FaqItem
          key={item.id}
          item={item}
          isOpen={openFaqId === item.id}
          onToggle={() => handleToggle(item.id)}
        />
      ))}
    </div>
  )
}

const REVIEWS_PER_PAGE = 3

function StarIcon(props) {
  const filled = props.filled
  const className = props.className ?? 'h-4 w-4'

  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path
        d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.9l-4.94 2.81.94-5.5-4-3.9 5.53-.8L10 1.5z"
        className={filled ? 'fill-warning' : 'fill-none stroke-warning'}
        strokeWidth={filled ? 0 : 1.5}
      />
    </svg>
  )
}

function StarRating(props) {
  const value = props.value
  const size = props.size ?? 'h-5 w-5'

  return (
    <span className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <StarIcon key={star} filled={star <= value} className={size} />
      ))}
    </span>
  )
}

function RatingBreakdownRow(props) {
  const stars = props.stars
  const percent = props.percent

  return (
    <div className="flex items-center gap-3 text-sm">
      <StarRating value={stars} size="h-3.5 w-3.5" />
      <span className="w-10 shrink-0 text-foreground">{percent}%</span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-line">
        <div
          className="h-full rounded-full bg-warning"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

function ReviewItem(props) {
  const review = props.review

  return (
    <li className="border-b border-line py-6 last:border-b-0">
      <div className="flex gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-canvas text-sm font-semibold text-ink">
          {review.initials}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <p className="font-bold text-ink">{review.name}</p>
            <time className="text-sm text-muted">{review.date}</time>
          </div>

          <p className="mt-3 text-[15px] leading-relaxed text-foreground">
            {review.content}
          </p>

          <button
            type="button"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:text-primary-hover"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
              <path
                d="M9 14 4 9l5-5M20 20v-6a4 4 0 0 0-4-4H4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Reply
          </button>
        </div>
      </div>
    </li>
  )
}

function ReviewsTabContent() {
  const [currentPage, setCurrentPage] = useState(1)
  const courseReviews = getCourseReviews()
  const summary = getCourseReviewsSummary()

  const totalPages = Math.max(1, Math.ceil(courseReviews.length / REVIEWS_PER_PAGE))

  const pageReviews = useMemo(() => {
    const start = (currentPage - 1) * REVIEWS_PER_PAGE
    return courseReviews.slice(start, start + REVIEWS_PER_PAGE)
  }, [currentPage, courseReviews])

  const filledStars = Math.round(summary.average)

  return (
    <div className="rounded-xl border border-line bg-surface p-6 md:p-8">
      <h3 className="text-xl font-bold text-ink">Comments</h3>

      <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
        <div className="shrink-0">
          <p className="text-4xl font-bold leading-none text-ink">{summary.average.toFixed(1)}</p>
          <div className="mt-2">
            <StarRating value={filledStars} size="h-6 w-6" />
          </div>
          <p className="mt-2 text-sm text-muted">
            based on {summary.totalRatings} ratings
          </p>
        </div>

        <div className="min-w-0 flex-1 space-y-2.5">
          {summary.breakdown.map((row) => (
            <RatingBreakdownRow
              key={row.stars}
              stars={row.stars}
              percent={row.percent}
            />
          ))}
        </div>
      </div>

      <ul className="mt-4">
        {pageReviews.map((review) => (
          <ReviewItem key={review.id} review={review} />
        ))}
      </ul>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  )
}

function StudentIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-primary" aria-hidden="true">
      <path
        d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm-8 9v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function LessonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-primary" aria-hidden="true">
      <path d="M6 4h12v16H6zM9 8h6M9 12h6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function AdminTabContent(props) {
  const course = props.course
  const courseAdminProfile = getCourseAdminProfile()
  const footerSocialLinks = getFooterSocialLinks()

  return (
    <div className="rounded-xl border border-line bg-surface p-6 md:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:gap-6">
        <div className="flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-lg bg-danger text-2xl font-bold text-surface">
          {courseAdminProfile.avatarInitials}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-xl font-bold text-ink md:text-2xl">
            {courseAdminProfile.name}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-foreground">
            {courseAdminProfile.shortBio}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-foreground">
            <span className="inline-flex items-center gap-2">
              <StudentIcon />
              {course.studentCount} Students
            </span>
            <span className="inline-flex items-center gap-2">
              <LessonIcon />
              {course.lessonCount} Lessons
            </span>
          </div>
        </div>
      </div>

      <p className="mt-6 text-[15px] leading-relaxed text-foreground">
        {courseAdminProfile.extendedBio}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="text-sm font-semibold text-ink">Follow:</span>
        <ul className="flex flex-wrap items-center gap-2">
          {footerSocialLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                aria-label={link.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface transition hover:border-primary"
              >
                <img
                  src={getFooterSocialIconUrl(link.iconKey)}
                  alt=""
                  className="h-4 w-4 object-contain opacity-70"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function CourseCommentForm() {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold text-ink">Leave A Comment</h2>
      <p className="mt-2 text-sm text-muted">
        Your email address will not be published. Required fields are marked *
      </p>

      <form className="mt-6 space-y-5" onSubmit={(e) => e.preventDefault()}>
        <div className="grid gap-5 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">
              Name*
            </span>
            <input
              type="text"
              required
              className="w-full rounded-lg border border-line bg-surface px-4 py-3 text-ink outline-none transition focus:border-primary"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">
              Email*
            </span>
            <input
              type="email"
              required
              className="w-full rounded-lg border border-line bg-surface px-4 py-3 text-ink outline-none transition focus:border-primary"
            />
          </label>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">
            Comment
          </span>
          <textarea
            rows={5}
            className="w-full resize-y rounded-lg border border-line bg-surface px-4 py-3 text-ink outline-none transition focus:border-primary"
          />
        </label>

        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-line accent-primary"
          />
          <span className="text-sm text-foreground">
            Save my name, email in this browser for the next time I comment
          </span>
        </label>

        <button type="submit" className="btn-primary">
          Post Comment
        </button>
      </form>
    </section>
  )
}

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'admin', label: 'Admin' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'reviews', label: 'Reviews' },
]

function TabContent(props) {
  const activeTab = props.activeTab
  const course = props.course

  if (activeTab === 'curriculum') {
    return <CurriculumTabContent course={course} />
  }

  if (activeTab === 'admin') {
    return <AdminTabContent course={course} />
  }

  if (activeTab === 'faqs') {
    return <FaqsTabContent />
  }

  if (activeTab === 'reviews') {
    return <ReviewsTabContent />
  }

  if (activeTab === 'overview') {
    const courseTabDummyContent = getCourseTabDummyContent()

    return (
      <div className="space-y-6 text-[16px] leading-[1.7] text-foreground">
        {course.description ? (
          <div>
            <h3 className="mb-2 text-lg font-bold text-ink">Mô tả</h3>
            <p>{course.description}</p>
          </div>
        ) : (
          <p>{courseTabDummyContent.overview}</p>
        )}
        {course.objectives ? (
          <div>
            <h3 className="mb-2 text-lg font-bold text-ink">Mục tiêu</h3>
            <p>{course.objectives}</p>
          </div>
        ) : null}
      </div>
    )
  }

  return (
    <p className="text-[16px] leading-[1.7] text-foreground">
      {getCourseTabDummyContent()[activeTab]}
    </p>
  )
}

export default function CourseDetailPage() {
  const { courseId } = useParams()
  const course = getCourseDetail(courseId)
  const [activeTab, setActiveTab] = useState('overview')

  if (!course) {
    return (
      <main className="section-default">
        <div className="container-default text-center">
          <h1 className="text-2xl font-bold text-ink">Course not found</h1>
          <Link to="/courses" className="btn-primary mt-6 inline-flex">
            Back to courses
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main>
      <CourseDetailHero course={course} />

      <section className="pb-12 pt-6 md:pb-14 md:pt-8 lg:pb-16">
        <div className="container-default">
          <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start lg:gap-10">
            <div className="min-w-0 lg:order-1">
              <div className="overflow-hidden rounded-2xl border border-line">
                <div
                  className="flex flex-wrap border-b border-line bg-surface"
                  role="tablist"
                  aria-label="Course sections"
                >
                  {tabs.map((tab) => {
                    const isActive = activeTab === tab.id

                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-5 py-4 text-[16px] font-semibold transition md:px-6 md:text-[17px] ${
                          isActive
                            ? 'bg-canvas text-primary'
                            : 'text-ink hover:bg-canvas/60 hover:text-primary'
                        }`}
                      >
                        {tab.label}
                      </button>
                    )
                  })}
                </div>

                <div role="tabpanel" className="bg-canvas p-6 md:p-8 lg:p-10">
                  <TabContent activeTab={activeTab} course={course} />
                </div>
              </div>

              <CourseCommentForm />
            </div>

            <div className="lg:order-2">
              <CourseDetailSidebar course={course} />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

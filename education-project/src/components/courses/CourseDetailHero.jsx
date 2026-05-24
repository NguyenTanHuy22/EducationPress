function MetaItem(props) {
  const icon = props.icon
  const label = props.label

  return (
    <span className="inline-flex items-center gap-2 text-sm text-surface/90 md:text-[15px]">
      <span className="text-primary">{icon}</span>
      {label}
    </span>
  )
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 7v5l3 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function StudentIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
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

function LevelIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path d="M4 18V6M10 18V10M16 18v-6M22 18V4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function LessonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path d="M6 4h12v16H6zM9 8h6M9 12h6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function QuizIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.2c-.8.5-1 1-1 1.8v.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="17" r="0.8" fill="currentColor" />
    </svg>
  )
}

export function CourseDetailHero(props) {
  const course = props.course

  return (
    <section className="bg-ink text-surface">
      <div className="container-default py-10 md:py-12 lg:py-14">
        <span className="inline-block rounded bg-foreground px-3 py-1.5 text-sm font-medium text-surface">
          {course.categoryName}
        </span>

        <p className="mt-4 text-sm text-surface/80">
          <span className="text-surface/60">by </span>
          <span className="font-medium text-surface">{course.author}</span>
        </p>

        <h1 className="mt-3 max-w-4xl text-2xl font-bold leading-tight md:text-3xl lg:text-4xl">
          {course.title}
        </h1>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <MetaItem icon={<ClockIcon />} label={course.duration} />
          <MetaItem
            icon={<StudentIcon />}
            label={`${course.studentCount} Students`}
          />
          <MetaItem icon={<LevelIcon />} label={course.levelLabel} />
          <MetaItem
            icon={<LessonIcon />}
            label={`${course.lessonCount} Lessons`}
          />
          <MetaItem icon={<QuizIcon />} label={`${course.quizCount} Quizzes`} />
        </div>
      </div>
    </section>
  )
}

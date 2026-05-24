import { Link } from 'react-router'
import { getCourseImageUrl } from '../../api/api_data.js'

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-primary" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 7v5l3 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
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

export function CourseCard(props) {
  const imageKey = props.imageKey
  const categoryName = props.categoryName
  const title = props.title
  const author = props.author
  const duration = props.duration
  const studentCount = props.studentCount
  const originalPrice = props.originalPrice
  const currentPrice = props.currentPrice
  const courseTo = props.courseTo ?? '/courses'
  const layout = props.layout ?? 'grid'

  const imgSrc = getCourseImageUrl(imageKey)
  const isFree = String(currentPrice).trim().toLowerCase() === 'free'
  const isList = layout === 'list'

  return (
    <Link
      to={courseTo}
      className={`group flex h-full cursor-pointer overflow-hidden rounded-2xl border border-line bg-surface no-underline shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        isList ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      <div
        className={`relative shrink-0 overflow-hidden ${
          isList ? 'md:w-[300px] lg:w-[340px]' : ''
        }`}
      >
        <img
          src={imgSrc}
          alt=""
          className="aspect-4/3 w-full object-cover"
        />
        <span className="absolute left-4 top-4 rounded-md bg-ink px-3 py-1.5 text-xs font-medium text-surface">
          {categoryName}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs text-foreground">
          <span className="text-muted">by </span>
          <span className="font-medium text-ink">{author}</span>
        </p>

        <h3 className="mt-2 line-clamp-2 text-lg font-bold leading-tight text-ink min-h-[45px]">
          {title}
        </h3>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-foreground">
          <span className="inline-flex items-center gap-1.5">
            <ClockIcon />
            {duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <StudentIcon />
            {studentCount} Students
          </span>
        </div>

        <div className="mt-4 border-t border-line pt-4">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              {originalPrice ? (
                <span className="mr-2 text-sm text-muted line-through">
                  {originalPrice}
                </span>
              ) : null}
              <span
                className={
                  isFree
                    ? 'text-base font-semibold text-success'
                    : 'text-base font-semibold text-ink'
                }
              >
                {currentPrice}
              </span>
            </div>
            <span className="shrink-0 text-sm font-bold text-ink transition group-hover:text-primary">
              View More
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

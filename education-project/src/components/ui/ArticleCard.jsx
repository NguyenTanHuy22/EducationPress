import { getArticleImageUrl } from '../../api/api_data.js'

function CalendarIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  )
}

export function ArticleCard({ imageKey, title, date, excerpt }) {
  const imageSrc = getArticleImageUrl(imageKey)

  return (
    <article className="group cursor-pointer overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:shadow-lg hover:translate-y-[-10px]">
      <img
        src={imageSrc}
        alt=""
        className="aspect-4/3 w-full object-cover"
      />
      <div className="space-y-3 p-5">
        <h3 className="line-clamp-2 text-base font-semibold leading-snug text-ink transition-colors duration-300 group-hover:text-primary">
          {title}
        </h3>
        <p className="flex items-center gap-2 text-sm text-muted">
          <CalendarIcon className="h-4 w-4 shrink-0 text-primary" />
          {date}
        </p>
        <p className="line-clamp-3 text-sm leading-relaxed text-foreground">
          {excerpt}
        </p>
      </div>
    </article>
  )
}

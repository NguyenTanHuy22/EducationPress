export function CourseListToolbar(props) {
  const search = props.search
  const onSearchChange = props.onSearchChange
  const viewMode = props.viewMode
  const onViewModeChange = props.onViewModeChange

  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="text-3xl font-bold text-ink md:text-4xl">All Courses</h1>

      <div className="flex items-center gap-3">
        <label className="relative flex-1 sm:w-[280px]">
          <span className="sr-only">Search courses</span>
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search"
            className="w-full rounded-full border border-line bg-surface py-3 pl-5 pr-12 text-[15px] text-ink outline-none transition focus:border-primary"
          />
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-primary">
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <circle
                cx="11"
                cy="11"
                r="7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M16.5 16.5L21 21"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </span>
        </label>

        <div className="flex shrink-0 items-center gap-1 rounded-full border border-line p-1">
          <button
            type="button"
            onClick={() => onViewModeChange('grid')}
            className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
              viewMode === 'grid'
                ? 'bg-primary text-surface'
                : 'text-ink hover:text-primary'
            }`}
            aria-label="Grid view"
            aria-pressed={viewMode === 'grid'}
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <rect x="1" y="1" width="7" height="7" rx="1" />
              <rect x="12" y="1" width="7" height="7" rx="1" />
              <rect x="1" y="12" width="7" height="7" rx="1" />
              <rect x="12" y="12" width="7" height="7" rx="1" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('list')}
            className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
              viewMode === 'list'
                ? 'bg-primary text-surface'
                : 'text-ink hover:text-primary'
            }`}
            aria-label="List view"
            aria-pressed={viewMode === 'list'}
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <rect x="1" y="3" width="18" height="3" rx="1" />
              <rect x="1" y="9" width="18" height="3" rx="1" />
              <rect x="1" y="15" width="18" height="3" rx="1" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

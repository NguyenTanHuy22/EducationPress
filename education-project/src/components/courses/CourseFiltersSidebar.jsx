import { getCourseListFilters } from '../../api/api_data.js'

function StarRow({ filled }) {
  return (
    <span className="inline-flex gap-0.5 text-primary" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          viewBox="0 0 20 20"
          className={`h-3.5 w-3.5 ${star <= filled ? 'fill-current' : 'fill-none stroke-current'}`}
        >
          <path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.9l-4.94 2.81.94-5.5-4-3.9 5.53-.8L10 1.5z" />
        </svg>
      ))}
    </span>
  )
}

function FilterGroup(props) {
  const title = props.title
  const children = props.children

  return (
    <div className="border-b border-line py-6 first:pt-0 last:border-b-0 last:pb-0">
      <h3 className="mb-4 text-lg font-bold text-ink">{title}</h3>
      <ul className="space-y-3">{children}</ul>
    </div>
  )
}

function FilterOption(props) {
  const id = props.id
  const label = props.label
  const count = props.count
  const checked = props.checked
  const onChange = props.onChange
  const leading = props.leading

  return (
    <li>
      <label className="flex cursor-pointer items-center justify-between gap-3">
        <span className="inline-flex min-w-0 items-center gap-3">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            className="h-4 w-4 shrink-0 rounded border-line accent-ink"
          />
          <span
            className={`inline-flex items-center gap-2 text-[15px] ${
              checked ? 'font-semibold text-ink' : 'text-foreground'
            }`}
          >
            {leading}
            {label}
          </span>
        </span>
        <span className="shrink-0 text-sm text-muted">{count}</span>
      </label>
    </li>
  )
}

export function CourseFiltersSidebar(props) {
  const filters = props.filters
  const onToggle = props.onToggle
  const courseListFilters = getCourseListFilters()

  return (
    <aside className="rounded-2xl border border-line bg-surface p-6 lg:sticky lg:top-6 lg:self-start">
      <FilterGroup title="Course Category">
        {courseListFilters.categories.map((item) => (
          <FilterOption
            key={String(item.id)}
            id={String(item.id)}
            label={item.label}
            count={item.count}
            checked={filters.categories.some(
              (id) => Number(id) === Number(item.id),
            )}
            onChange={() => onToggle('categories', item.id)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Price">
        {courseListFilters.prices.map((item) => (
          <FilterOption
            key={item.id}
            id={item.id}
            label={item.label}
            count={item.count}
            checked={filters.prices.includes(item.id)}
            onChange={() => onToggle('prices', item.id)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Review">
        {courseListFilters.reviews.map((item) => (
          <FilterOption
            key={item.id}
            id={String(item.id)}
            label=""
            count={item.count}
            checked={filters.reviews.includes(item.id)}
            onChange={() => onToggle('reviews', item.id)}
            leading={<StarRow filled={item.id} />}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Level">
        {courseListFilters.levels.map((item) => (
          <FilterOption
            key={item.id}
            id={item.id}
            label={item.label}
            count={item.count}
            checked={filters.levels.includes(item.id)}
            onChange={() => onToggle('levels', item.id)}
          />
        ))}
      </FilterGroup>
    </aside>
  )
}

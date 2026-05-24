import { Link, useLocation, useParams } from 'react-router'
import { getBreadcrumbs } from '../../utils/breadcrumbs.js'

export function PageBreadcrumb() {
  const { pathname } = useLocation()
  const params = useParams()
  const items = getBreadcrumbs(pathname, params)

  if (!items) {
    return null
  }

  return (
    <nav
      aria-label="Breadcrumb"
      className="border-b border-line bg-canvas"
    >
      <div className="container-default py-4">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[16px]">
          {items.map((item, index) => {
            const isLast = index === items.length - 1

            return (
              <li key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
                {index > 0 ? (
                  <span className="text-muted" aria-hidden="true">
                    &gt;
                  </span>
                ) : null}
                {!isLast && item.to ? (
                  <Link
                    to={item.to}
                    className="font-medium text-foreground transition hover:text-primary"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    className={
                      isLast
                        ? 'font-medium text-muted'
                        : 'font-medium text-foreground'
                    }
                  >
                    {item.label}
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}

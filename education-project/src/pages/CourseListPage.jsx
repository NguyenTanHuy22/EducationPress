import { useMemo, useState } from 'react'
import { getAllCourses } from '../api/api_data.js'
import { CourseFiltersSidebar } from '../components/courses/CourseFiltersSidebar.jsx'
import { CourseListToolbar } from '../components/courses/CourseListToolbar.jsx'
import { CourseCard } from '../components/ui/CourseCard.jsx'
import { Pagination } from '../components/ui/Pagination.jsx'
import { filterCourses, paginateCourses } from '../utils/filterCourses.js'

const defaultFilters = {
  categories: [],
  prices: ['all'],
  reviews: [],
  levels: ['all'],
}

function toggleInList(list, id) {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id]
}

export default function CourseListPage() {
  const allCourses = useMemo(() => getAllCourses(), [])
  const [search, setSearch] = useState('')
  const [viewMode, setViewMode] = useState('grid')
  const [currentPage, setCurrentPage] = useState(1)
  const [filters, setFilters] = useState(defaultFilters)

  const filteredCourses = useMemo(
    () => filterCourses(allCourses, filters, search),
    [allCourses, filters, search],
  )

  const { items, totalPages, currentPage: safePage } = useMemo(
    () => paginateCourses(filteredCourses, currentPage),
    [filteredCourses, currentPage],
  )

  function handleToggleFilter(group, id) {
    setFilters((prev) => {
      if (group === 'prices') {
        if (id === 'all') {
          return { ...prev, prices: ['all'] }
        }
        const withoutAll = prev.prices.filter((p) => p !== 'all')
        const next = toggleInList(withoutAll, id)
        return { ...prev, prices: next.length === 0 ? ['all'] : next }
      }

      if (group === 'levels') {
        if (id === 'all') {
          return { ...prev, levels: ['all'] }
        }
        const withoutAll = prev.levels.filter((l) => l !== 'all')
        const next = toggleInList(withoutAll, id)
        return { ...prev, levels: next.length === 0 ? ['all'] : next }
      }

      return {
        ...prev,
        [group]: toggleInList(prev[group], id),
      }
    })
    setCurrentPage(1)
  }

  function handleSearchChange(value) {
    setSearch(value)
    setCurrentPage(1)
  }

  return (
    <main className="section-default bg-canvas/40">
      <div className="container-default">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <div className="min-w-0 flex-1">
            <CourseListToolbar
              search={search}
              onSearchChange={handleSearchChange}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />

            {items.length === 0 ? (
              <p className="rounded-2xl border border-line bg-surface p-10 text-center text-foreground">
                No courses match your filters.
              </p>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid gap-6 sm:grid-cols-2'
                    : 'flex flex-col gap-6'
                }
              >
                {items.map((course) => (
                  <CourseCard
                    key={course.id}
                    layout={viewMode}
                    imageKey={course.imageKey}
                    categoryName={course.categoryName}
                    title={course.title}
                    author={course.author}
                    duration={course.duration}
                    studentCount={course.studentCount}
                    originalPrice={course.originalPrice}
                    currentPrice={course.currentPrice}
                    courseTo={`/courses/${course.id}`}
                  />
                ))}
              </div>
            )}

            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>

          <div className="w-full shrink-0 lg:w-[300px] xl:w-[320px]">
            <CourseFiltersSidebar
              filters={filters}
              onToggle={handleToggleFilter}
            />
          </div>
        </div>
      </div>
    </main>
  )
}

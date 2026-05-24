const PAGE_SIZE = 6

export { PAGE_SIZE }

function isFreePrice(currentPrice) {
  return String(currentPrice).trim().toLowerCase() === 'free'
}

export function filterCourses(allCourses, filters, search) {
  let result = [...allCourses]

  const query = search.trim().toLowerCase()
  if (query) {
    result = result.filter(
      (course) =>
        course.title.toLowerCase().includes(query) ||
        course.author.toLowerCase().includes(query) ||
        course.categoryName.toLowerCase().includes(query),
    )
  }

  if (filters.categories.length > 0) {
    const selected = new Set(filters.categories.map((id) => Number(id)))
    result = result.filter((course) =>
      selected.has(Number(course.categoryId)),
    )
  }

  const priceFilters = filters.prices.filter((p) => p !== 'all')
  if (priceFilters.length > 0 && !filters.prices.includes('all')) {
    result = result.filter((course) => {
      const free = isFreePrice(course.currentPrice)
      if (priceFilters.includes('free') && priceFilters.includes('paid')) {
        return true
      }
      if (priceFilters.includes('free')) {
        return free
      }
      if (priceFilters.includes('paid')) {
        return !free
      }
      return true
    })
  }

  if (filters.reviews.length > 0) {
    result = result.filter((course) =>
      filters.reviews.includes(course.reviewStars),
    )
  }

  const levelFilters = filters.levels.filter((l) => l !== 'all')
  if (levelFilters.length > 0 && !filters.levels.includes('all')) {
    result = result.filter((course) => {
      const level = course.level ?? 'all'
      if (level === 'all') {
        return levelFilters.includes('all')
      }
      return levelFilters.includes(level)
    })
  }

  return result
}

export function paginateCourses(courses, page) {
  const totalPages = Math.max(1, Math.ceil(courses.length / PAGE_SIZE))
  const safePage = Math.min(Math.max(1, page), totalPages)
  const start = (safePage - 1) * PAGE_SIZE

  return {
    items: courses.slice(start, start + PAGE_SIZE),
    totalPages,
    currentPage: safePage,
  }
}

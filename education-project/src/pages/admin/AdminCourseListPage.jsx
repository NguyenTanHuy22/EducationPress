import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { getCategoryById } from '../../api/api_data.js'
import { deleteCourse, getCourses } from '../../utils/courseStore.js'

export default function AdminCourseListPage() {
  const navigate = useNavigate()
  const [refreshKey, setRefreshKey] = useState(0)

  const courseRows = useMemo(() => {
    return getCourses().map((course) => ({
      ...course,
      categoryName: getCategoryById(course.categoryId)?.name ?? '—',
    }))
  }, [refreshKey])

  function handleDelete(courseId, title) {
    const confirmed = window.confirm(
      `Xóa khóa học "${title}"? Hành động này không thể hoàn tác.`,
    )

    if (!confirmed) {
      return
    }

    deleteCourse(courseId)
    setRefreshKey((k) => k + 1)
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink md:text-3xl">
            Danh sách khóa học
          </h1>
          <p className="mt-2 text-sm text-foreground">
            Tạo, chỉnh sửa hoặc xóa khóa học trên hệ thống.
          </p>
        </div>
        <Link to="/admin/courses/new" className="btn-primary">
          + Tạo khóa học
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-line bg-canvas text-ink">
              <tr>
                <th className="px-5 py-4 font-semibold">ID</th>
                <th className="px-5 py-4 font-semibold">Tiêu đề</th>
                <th className="px-5 py-4 font-semibold">Danh mục</th>
                <th className="px-5 py-4 font-semibold">Giá</th>
                <th className="px-5 py-4 font-semibold">Featured</th>
                <th className="px-5 py-4 text-right font-semibold">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {courseRows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-muted">
                    Chưa có khóa học. Hãy tạo khóa học mới.
                  </td>
                </tr>
              ) : (
                courseRows.map((course) => (
                  <tr key={course.id} className="border-b border-line/80 last:border-0">
                    <td className="px-5 py-4 text-muted">#{course.id}</td>
                    <td className="max-w-xs px-5 py-4 font-medium text-ink">
                      {course.title}
                    </td>
                    <td className="px-5 py-4 text-foreground">{course.categoryName}</td>
                    <td className="px-5 py-4 text-foreground">{course.currentPrice}</td>
                    <td className="px-5 py-4">
                      {course.isFeatured ? (
                        <span className="text-success">Có</span>
                      ) : (
                        <span className="text-muted">Không</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => navigate(`/admin/courses/${course.id}/edit`)}
                          className="rounded-lg border border-line px-3 py-1.5 text-sm font-semibold text-ink transition hover:border-primary hover:text-primary"
                        >
                          Sửa
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(course.id, course.title)}
                          className="rounded-lg border border-danger/40 px-3 py-1.5 text-sm font-semibold text-danger transition hover:bg-danger/10"
                        >
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

import { Link, useParams } from 'react-router'
import { getCourseDetail } from '../api/api_data.js'
import { useClientAuth } from '../context/ClientAuthContext.jsx'
import { CourseDetailHero } from '../components/courses/CourseDetailHero.jsx'
import { isStudentEnrolled } from '../utils/enrollmentStore.js'

export default function MyCourseDetailPage() {
  const { courseId } = useParams()
  const { student } = useClientAuth()
  const course = getCourseDetail(courseId)
  const enrolled = isStudentEnrolled(student.id, courseId)

  if (!course) {
    return (
      <main className="section-default">
        <div className="container-default text-center">
          <h1 className="text-2xl font-bold text-ink">Không tìm thấy khóa học</h1>
          <Link to="/my-courses" className="btn-primary mt-6 inline-flex">
            Về danh sách
          </Link>
        </div>
      </main>
    )
  }

  if (!enrolled) {
    return (
      <main className="section-default">
        <div className="container-default max-w-xl text-center">
          <h1 className="text-2xl font-bold text-ink">Chưa đăng ký khóa học</h1>
          <p className="mt-3 text-foreground">
            Bạn chưa đăng ký khóa học này nên không thể xem chi tiết tại đây.
          </p>
          <Link to="/courses" className="btn-primary mt-6 inline-flex">
            Xem khóa học công khai
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main>
      <CourseDetailHero course={course} />

      <section className="section-default pt-0">
        <div className="container-default max-w-4xl">
          <div className="rounded-2xl border border-line bg-surface p-6 md:p-8">
            <h2 className="text-xl font-bold text-ink">Tổng quan khóa học</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-foreground">
              {course.description || 'Chưa có mô tả cho khóa học này.'}
            </p>
            {course.objectives ? (
              <>
                <h3 className="mt-6 text-lg font-bold text-ink">Mục tiêu</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-foreground">
                  {course.objectives}
                </p>
              </>
            ) : null}

            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-muted">Danh mục</dt>
                <dd className="font-medium text-ink">{course.categoryName}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Cấp độ</dt>
                <dd className="font-medium text-ink">{course.levelLabel}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Thời lượng</dt>
                <dd className="font-medium text-ink">{course.duration}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Bài học</dt>
                <dd className="font-medium text-ink">{course.lessonCount} lessons</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to={`/my-courses/${course.id}/lessons`}
                className="btn-primary inline-flex"
              >
                Vào học — xem bài học
              </Link>
              <Link
                to="/my-courses"
                className="inline-flex items-center text-sm font-semibold text-primary hover:underline"
              >
                ← Danh sách khóa học
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

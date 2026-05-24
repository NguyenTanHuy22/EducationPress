import { Link } from 'react-router'
import { getAllCourses } from '../api/api_data.js'
import { useClientAuth } from '../context/ClientAuthContext.jsx'
import { CourseCard } from '../components/ui/CourseCard.jsx'
import { getEnrolledCourseIds } from '../utils/enrollmentStore.js'

export default function MyCoursesPage() {
  const { student } = useClientAuth()
  const enrolledIds = getEnrolledCourseIds(student.id)
  const enrolledCourses = getAllCourses().filter((course) =>
    enrolledIds.includes(course.id),
  )

  return (
    <main className="section-default">
      <div className="container-default">
        <h1 className="text-2xl font-bold text-ink md:text-3xl">Khóa học đã đăng ký</h1>
        <p className="mt-2 text-sm text-foreground">
          Các khóa học đã được admin duyệt ({enrolledCourses.length}).
        </p>

        {enrolledCourses.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-line bg-surface p-10 text-center">
            <p className="text-foreground">
              Chưa có khóa học được duyệt. Đăng ký trên trang khóa học và chờ
              admin duyệt.
            </p>
            <Link to="/courses" className="btn-primary mt-6 inline-flex">
              Khám phá khóa học
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {enrolledCourses.map((course) => (
              <CourseCard
                key={course.id}
                imageKey={course.imageKey}
                categoryName={course.categoryName}
                title={course.title}
                author={course.author}
                duration={course.duration}
                studentCount={course.studentCount}
                originalPrice={course.originalPrice}
                currentPrice={course.currentPrice}
                courseTo={`/my-courses/${course.id}`}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

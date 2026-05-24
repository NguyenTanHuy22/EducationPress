import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { getCourseImageUrl } from '../../api/api_data.js'
import { useClientAuth } from '../../context/ClientAuthContext.jsx'
import {
  getEnrollment,
  isStudentEnrolled,
  requestCourseEnrollment,
} from '../../utils/enrollmentStore.js'

export function CourseDetailSidebar(props) {
  const course = props.course
  const { isAuthenticated, student } = useClientAuth()
  const navigate = useNavigate()
  const [message, setMessage] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const isFree = String(course.currentPrice).trim().toLowerCase() === 'free'
  const hasDiscount = Boolean(course.originalPrice) && !isFree
  const imageSrc = getCourseImageUrl(course.imageKey)

  const enrollment =
    isAuthenticated && student
      ? getEnrollment(student.id, course.id)
      : null
  const enrolled = isAuthenticated && isStudentEnrolled(student.id, course.id)
  const isPending = enrollment?.status === 'pending'
  const isRejected = enrollment?.status === 'rejected'

  let priceClass = 'text-primary'
  if (isFree) {
    priceClass = 'text-success'
  } else if (hasDiscount) {
    priceClass = 'text-danger'
  }

  function handleStartNow() {
    setMessage('')
    setSuccessMsg('')

    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/courses/${course.id}` } } })
      return
    }

    if (enrolled) {
      navigate(`/my-courses/${course.id}/lessons`)
      return
    }

    if (isPending) {
      setMessage('Yêu cầu đăng ký đang chờ admin duyệt.')
      return
    }

    const result = requestCourseEnrollment(student.id, course.id)
    if (!result.ok) {
      setMessage(result.message)
      return
    }

    setSuccessMsg(
      'Đã gửi yêu cầu đăng ký khóa học. Admin sẽ duyệt để bạn có thể vào học.',
    )
  }

  let buttonLabel = 'Đăng ký khóa học'
  if (enrolled) {
    buttonLabel = 'Vào học'
  } else if (isPending) {
    buttonLabel = 'Chờ duyệt'
  } else if (isRejected) {
    buttonLabel = 'Đăng ký lại'
  }

  return (
    <aside className="w-full lg:w-[360px] lg:shrink-0">
      <div className="overflow-hidden rounded-3xl bg-surface shadow-[0_8px_32px_rgba(0,0,0,0.1)] lg:mt-[-180px]">
        <img
          src={imageSrc}
          alt=""
          className="aspect-4/3 w-full object-cover"
        />

        <div className="px-4 py-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-baseline gap-2">
              {course.originalPrice ? (
                <span className="shrink-0 text-sm text-muted line-through">
                  {course.originalPrice}
                </span>
              ) : null}
              <span className={`text-xl font-bold leading-none ${priceClass}`}>
                {course.currentPrice}
              </span>
            </div>

            <button
              type="button"
              onClick={handleStartNow}
              disabled={isPending}
              className={`btn-primary shrink-0 whitespace-nowrap px-5 py-2.5 text-base ${
                isPending ? 'cursor-not-allowed opacity-70' : ''
              }`}
            >
              {buttonLabel}
            </button>
          </div>

          {successMsg ? (
            <p className="mt-2 text-sm text-success">{successMsg}</p>
          ) : null}
          {message ? (
            <p className="mt-2 text-sm text-danger">{message}</p>
          ) : null}
          {isPending ? (
            <p className="mt-2 text-sm text-warning">
              Admin đang xét duyệt đăng ký khóa học của bạn.
            </p>
          ) : null}
          {isRejected ? (
            <p className="mt-2 text-sm text-danger">
              Đăng ký bị từ chối. Bạn có thể gửi yêu cầu lại.
            </p>
          ) : null}

          {enrolled ? (
            <Link
              to={`/my-courses/${course.id}`}
              className="mt-3 block text-center text-sm font-semibold text-primary hover:underline"
            >
              Xem khóa học đã đăng ký
            </Link>
          ) : null}
        </div>
      </div>
    </aside>
  )
}

import { matchPath } from 'react-router'
import { getCourseById } from '../api/api_data.js'

const homepage = { label: 'Homepage', to: '/' }

function courseTitle(courseId) {
  return getCourseById(courseId)?.title ?? 'Course detail'
}

/**
 * Trả về mảng breadcrumb theo pathname + params.
 * Mỗi phần tử: { label, to? } — mục cuối không có `to`.
 */
export function getBreadcrumbs(pathname, params = {}) {
  const matchers = [
    {
      pattern: '/my-courses/:courseId/lessons',
      resolve: () => [
        homepage,
        { label: 'My Courses', to: '/my-courses' },
        { label: courseTitle(params.courseId), to: `/my-courses/${params.courseId}` },
        { label: 'Lessons' },
      ],
    },
    {
      pattern: '/my-courses/:courseId',
      resolve: () => [
        homepage,
        { label: 'My Courses', to: '/my-courses' },
        { label: courseTitle(params.courseId) },
      ],
    },
    {
      pattern: '/my-courses',
      resolve: () => [homepage, { label: 'My Courses' }],
    },
    {
      pattern: '/admin/login',
      resolve: () => [
        homepage,
        { label: 'Admin', to: '/admin/login' },
        { label: 'Login' },
      ],
    },
    {
      pattern: '/admin/enrollments',
      resolve: () => [
        homepage,
        { label: 'Admin', to: '/admin/login' },
        { label: 'Đăng ký khóa học' },
      ],
    },
    {
      pattern: '/admin/students/:studentId/courses',
      resolve: () => [
        homepage,
        { label: 'Admin', to: '/admin/login' },
        { label: 'Học viên', to: '/admin/students' },
        { label: 'Khóa học học viên' },
      ],
    },
    {
      pattern: '/admin/students/:studentId/edit',
      resolve: () => [
        homepage,
        { label: 'Admin', to: '/admin/login' },
        { label: 'Học viên', to: '/admin/students' },
        { label: 'Sửa tài khoản' },
      ],
    },
    {
      pattern: '/admin/students/new',
      resolve: () => [
        homepage,
        { label: 'Admin', to: '/admin/login' },
        { label: 'Học viên', to: '/admin/students' },
        { label: 'Thêm học viên' },
      ],
    },
    {
      pattern: '/admin/students',
      resolve: () => [
        homepage,
        { label: 'Admin', to: '/admin/login' },
        { label: 'Quản lý học viên' },
      ],
    },
    {
      pattern: '/admin/courses/:courseId/edit',
      resolve: () => [
        homepage,
        { label: 'Admin', to: '/admin/login' },
        { label: 'Courses', to: '/admin/courses' },
        { label: 'Edit course' },
      ],
    },
    {
      pattern: '/admin/courses/new',
      resolve: () => [
        homepage,
        { label: 'Admin', to: '/admin/login' },
        { label: 'Courses', to: '/admin/courses' },
        { label: 'New course' },
      ],
    },
    {
      pattern: '/admin/courses',
      resolve: () => [
        homepage,
        { label: 'Admin', to: '/admin/login' },
        { label: 'Courses' },
      ],
    },
    {
      pattern: '/profile/edit',
      resolve: () => [
        homepage,
        { label: 'Profile', to: '/profile' },
        { label: 'Edit profile' },
      ],
    },
    {
      pattern: '/profile',
      resolve: () => [homepage, { label: 'Profile' }],
    },
    {
      pattern: '/forgot-password',
      resolve: () => [
        homepage,
        { label: 'Login / Register', to: '/login' },
        { label: 'Forgot password' },
      ],
    },
    {
      pattern: '/login',
      resolve: () => [homepage, { label: 'Login / Register' }],
    },
    {
      pattern: '/courses/:courseId',
      resolve: () => [
        homepage,
        { label: 'Course', to: '/courses' },
        { label: courseTitle(params.courseId) },
      ],
    },
    {
      pattern: '/courses',
      resolve: () => [homepage, { label: 'Course' }],
    },
  ]

  for (const { pattern, resolve } of matchers) {
    const match = matchPath({ path: pattern, end: true }, pathname)
    if (match) {
      return resolve(match.params)
    }
  }

  if (pathname !== '/') {
    return [homepage, { label: 'Page not found' }]
  }

  return null
}

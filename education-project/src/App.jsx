import { Navigate, Route, Routes } from 'react-router'
import { AdminAuthProvider } from './context/AdminAuthContext.jsx'
import { ClientAuthProvider } from './context/ClientAuthContext.jsx'
import { AdminLayout } from './components/admin/AdminLayout.jsx'
import { AdminProtectedRoute } from './components/admin/AdminProtectedRoute.jsx'
import { ClientProtectedRoute } from './components/auth/ClientProtectedRoute.jsx'
import { PublicLayout } from './components/layout/PublicLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import CourseListPage from './pages/CourseListPage.jsx'
import CourseDetailPage from './pages/CourseDetailPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import EditProfilePage from './pages/EditProfilePage.jsx'
import MyCoursesPage from './pages/MyCoursesPage.jsx'
import MyCourseDetailPage from './pages/MyCourseDetailPage.jsx'
import CourseLessonsPage from './pages/CourseLessonsPage.jsx'
import AdminLoginPage from './pages/admin/AdminLoginPage.jsx'
import AdminCourseListPage from './pages/admin/AdminCourseListPage.jsx'
import AdminCourseCreatePage from './pages/admin/AdminCourseCreatePage.jsx'
import AdminCourseEditPage from './pages/admin/AdminCourseEditPage.jsx'
import AdminStudentListPage from './pages/admin/AdminStudentListPage.jsx'
import AdminStudentCreatePage from './pages/admin/AdminStudentCreatePage.jsx'
import AdminStudentEditPage from './pages/admin/AdminStudentEditPage.jsx'
import AdminStudentCoursesPage from './pages/admin/AdminStudentCoursesPage.jsx'
import AdminEnrollmentListPage from './pages/admin/AdminEnrollmentListPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

export default function App() {
  return (
    <AdminAuthProvider>
      <ClientAuthProvider>
        <Routes>
          <Route path="/admin/login" element={<AdminLoginPage />} />

          <Route element={<AdminProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/courses" replace />} />
              <Route path="courses" element={<AdminCourseListPage />} />
              <Route path="courses/new" element={<AdminCourseCreatePage />} />
              <Route path="courses/:courseId/edit" element={<AdminCourseEditPage />} />
              <Route path="students" element={<AdminStudentListPage />} />
              <Route path="students/new" element={<AdminStudentCreatePage />} />
            <Route path="students/:studentId/edit" element={<AdminStudentEditPage />} />
            <Route
              path="students/:studentId/courses"
              element={<AdminStudentCoursesPage />}
            />
            <Route path="enrollments" element={<AdminEnrollmentListPage />} />
          </Route>
          </Route>

          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/courses" element={<CourseListPage />} />
            <Route path="/courses/:courseId" element={<CourseDetailPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            <Route element={<ClientProtectedRoute />}>
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/profile/edit" element={<EditProfilePage />} />
              <Route path="/my-courses" element={<MyCoursesPage />} />
              <Route path="/my-courses/:courseId" element={<MyCourseDetailPage />} />
              <Route
                path="/my-courses/:courseId/lessons"
                element={<CourseLessonsPage />}
              />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </ClientAuthProvider>
    </AdminAuthProvider>
  )
}

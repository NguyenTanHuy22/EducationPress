import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import { ScrollToTop } from './components/layout/ScrollToTop.jsx'
import { registerCourseSeed } from './utils/courseStore.js'
import { registerEnrollmentSeed } from './utils/enrollmentStore.js'
import { registerStudentSeed } from './utils/studentStore.js'
import {
  getCoursesFromApi,
  getEnrollmentsFromApi,
  getStudentsFromApi,
  loadApiData,
} from './api/api_data.js'

await loadApiData()

registerCourseSeed(getCoursesFromApi(), { force: true })
registerStudentSeed(getStudentsFromApi(), { force: true })
registerEnrollmentSeed(getEnrollmentsFromApi(), { force: true })

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ScrollToTop />
    <App />
  </BrowserRouter>,
)

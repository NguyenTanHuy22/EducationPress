/**
 * Mock data — cấu trúc gần API (chuẩn bị thay bằng fetch sau).
 *
 * categories  → danh mục (Top Categories)
 * courses     → khóa học, liên kết categoryId
 * articles      → bài viết (Latest Articles)
 * media         → URL ảnh/icon (sau API có thể là field url trực tiếp trên từng bản ghi)
 */

// --- Media (tĩnh → sau này API trả url đầy đủ) ---
export const media = {
  categoryIcons: {
    cate_ic01: '/cate_ic01.png',
    cate_ic02: '/cate_ic02.png',
    cate_ic03: '/cate_ic03.png',
    cate_ic04: '/cate_ic04.png',
    cate_ic05: '/cate_ic05.png',
    cate_ic06: '/cate_ic06.png',
    cate_ic07: '/cate_ic07.png',
    cate_ic08: '/cate_ic08.png',
    cate_ic09: '/cate_ic09.png',
    cate_ic10: '/cate_ic10.png',
  },
  courseImages: {
    featuredcourses_img01: '/featuredcourses_img01.jpg',
    featuredcourses_img02: '/featuredcourses_img02.jpg',
    featuredcourses_img03: '/featuredcourses_img03.jpg',
    featuredcourses_img04: '/featuredcourses_img04.jpg',
    featuredcourses_img05: '/featuredcourses_img05.jpg',
    featuredcourses_img06: '/featuredcourses_img06.jpg',
  },
  articleImages: {
    latestarticles_img01: '/latestarticles_img01.jpg',
    latestarticles_img02: '/latestarticles_img02.jpg',
    latestarticles_img03: '/latestarticles_img03.jpg',
  },
  footerSocialIcons: {
    ft_ic01: '/ft_ic01.svg',
    ft_ic02: '/ft_ic02.svg',
    ft_ic03: '/ft_ic03.svg',
    ft_ic04: '/ft_ic04.svg',
    ft_ic05: '/ft_ic05.svg',
  },
}

// --- Auth (mock — thay API / hash password sau) ---
export const adminAccount = {
  id: 1,
  role: 'admin',
  username: 'admin',
  email: 'admin@edupress.com',
  password: 'admin123',
  displayName: 'Admin',
}

/** Kiểm tra đăng nhập admin (email hoặc username + password) */
export function verifyAdminLogin(identifier, password) {
  const key = String(identifier).trim().toLowerCase()
  const isMatch =
    adminAccount.email.toLowerCase() === key ||
    adminAccount.username.toLowerCase() === key

  if (!isMatch || adminAccount.password !== password) {
    return null
  }

  const { password: _password, ...safeAdmin } = adminAccount
  return safeAdmin
}

/** Học viên (mock) — status: pending | approved | rejected */
export const studentsSeed = [
  {
    id: 1,
    username: 'learner01',
    email: 'learner01@edupress.com',
    password: 'student123',
    fullName: 'Nguyen Van An',
    status: 'approved',
    createdAt: '2024-10-01',
  },
  {
    id: 2,
    username: 'learner02',
    email: 'learner02@edupress.com',
    password: 'student123',
    fullName: 'Tran Thi Binh',
    status: 'approved',
    createdAt: '2024-11-12',
  },
  {
    id: 3,
    username: 'newstudent',
    email: 'newstudent@mail.com',
    password: 'student123',
    fullName: 'Le Van Cuong',
    status: 'pending',
    createdAt: '2025-01-08',
  },
  {
    id: 4,
    username: 'pending99',
    email: 'pending99@mail.com',
    password: 'student123',
    fullName: 'Pham Thi Dung',
    status: 'pending',
    createdAt: '2025-02-20',
  },
]

export const studentStatusLabels = {
  pending: 'Chờ duyệt',
  approved: 'Đã duyệt',
  rejected: 'Từ chối',
}

/** Đăng ký khóa học — status: pending | approved | rejected */
export const enrollmentsSeed = [
  {
    studentId: 1,
    courseId: 1,
    status: 'approved',
    requestedAt: '2024-10-05',
    enrolledAt: '2024-10-05',
  },
  {
    studentId: 1,
    courseId: 2,
    status: 'approved',
    requestedAt: '2024-11-01',
    enrolledAt: '2024-11-01',
  },
  {
    studentId: 2,
    courseId: 3,
    status: 'approved',
    requestedAt: '2024-12-10',
    enrolledAt: '2024-12-10',
  },
  {
    studentId: 1,
    courseId: 3,
    status: 'pending',
    requestedAt: '2025-03-15',
    enrolledAt: null,
  },
]

// --- Danh mục (nguồn chính) ---
export const categories = [
  { id: 1, name: 'Photography', slug: 'photography', iconKey: 'cate_ic01', courseCount: 12 },
  { id: 2, name: 'Design', slug: 'design', iconKey: 'cate_ic02', courseCount: 15 },
  { id: 3, name: 'Development', slug: 'development', iconKey: 'cate_ic03', courseCount: 18 },
  { id: 4, name: 'Business', slug: 'business', iconKey: 'cate_ic04', courseCount: 10 },
  { id: 5, name: 'Art', slug: 'art', iconKey: 'cate_ic05', courseCount: 9 },
  { id: 6, name: 'Music', slug: 'music', iconKey: 'cate_ic06', courseCount: 8 },
  { id: 7, name: 'Marketing', slug: 'marketing', iconKey: 'cate_ic07', courseCount: 7 },
  { id: 8, name: 'Language', slug: 'language', iconKey: 'cate_ic08', courseCount: 6 },
  { id: 9, name: 'Health', slug: 'health', iconKey: 'cate_ic09', courseCount: 5 },
  { id: 10, name: 'Technology', slug: 'technology', iconKey: 'cate_ic10', courseCount: 4 },
]

// --- Khóa học (categoryId → categories.id) ---
export const courses = [
  {
    id: 1,
    categoryId: 1,
    imageKey: 'featuredcourses_img01',
    title: 'Create An LMS Website With LearnPress',
    author: 'Admin',
    duration: '2 Weeks',
    studentCount: 156,
    originalPrice: '$29.0',
    currentPrice: 'Free',
    isFeatured: true,
    instructor: 'Admin',
    filterCategories: ['shop', 'academy'],
    level: 'beginner',
    reviewStars: 5,
  },
  {
    id: 2,
    categoryId: 2,
    imageKey: 'featuredcourses_img02',
    title: 'How To Teach An Online Course Amazingly Well',
    author: 'Admin',
    duration: '2 Weeks',
    studentCount: 48,
    originalPrice: '$49.0',
    currentPrice: '$35.0',
    isFeatured: true,
    instructor: 'Admin',
    filterCategories: ['office', 'educate'],
    level: 'intermediate',
    reviewStars: 4,
  },
  {
    id: 3,
    categoryId: 3,
    imageKey: 'featuredcourses_img03',
    title: 'Machine Learning A-Z: Hands-On Python & Data Science',
    author: 'Admin',
    duration: '2 Weeks',
    studentCount: 210,
    originalPrice: null,
    currentPrice: '$59.0',
    isFeatured: true,
    instructor: 'Admin',
    filterCategories: ['academy', 'university'],
    level: 'expert',
    reviewStars: 5,
  },
  {
    id: 4,
    categoryId: 4,
    imageKey: 'featuredcourses_img04',
    title: 'The Complete Digital Marketing Course',
    author: 'Admin',
    duration: '2 Weeks',
    studentCount: 92,
    originalPrice: '$39.0',
    currentPrice: 'Free',
    isFeatured: true,
    instructor: 'Admin',
    filterCategories: ['commercial', 'shop'],
    level: 'beginner',
    reviewStars: 4,
  },
  {
    id: 5,
    categoryId: 5,
    imageKey: 'featuredcourses_img05',
    title: 'Illustration for Beginners: Sketch & Color',
    author: 'Admin',
    duration: '2 Weeks',
    studentCount: 64,
    originalPrice: '$24.0',
    currentPrice: '$12.0',
    isFeatured: true,
    instructor: 'Admin',
    filterCategories: ['studio', 'educate'],
    level: 'beginner',
    reviewStars: 3,
  },
  {
    id: 6,
    categoryId: 6,
    imageKey: 'featuredcourses_img06',
    title: 'Introduction to Music Production in 30 Days',
    author: 'Admin',
    duration: '1 Month',
    studentCount: 331,
    originalPrice: '$99.0',
    currentPrice: 'Free',
    isFeatured: true,
    instructor: 'Admin',
    filterCategories: ['shop', 'academy'],
    level: 'intermediate',
    reviewStars: 4,
  },
  {
    id: 7,
    categoryId: 1,
    imageKey: 'featuredcourses_img01',
    title: 'Portrait Photography Masterclass',
    author: 'Admin',
    duration: '2 Weeks',
    studentCount: 89,
    originalPrice: '$29.0',
    currentPrice: 'Free',
    isFeatured: false,
    instructor: 'Admin',
    filterCategories: ['commercial', 'shop'],
    level: 'beginner',
    reviewStars: 5,
  },
  {
    id: 8,
    categoryId: 2,
    imageKey: 'featuredcourses_img02',
    title: 'UI/UX Design Fundamentals',
    author: 'Admin',
    duration: '4 Weeks',
    studentCount: 120,
    originalPrice: '$49.0',
    currentPrice: '$29.0',
    isFeatured: false,
    instructor: 'Admin',
    filterCategories: ['office', 'educate'],
    level: 'intermediate',
    reviewStars: 4,
  },
  {
    id: 9,
    categoryId: 3,
    imageKey: 'featuredcourses_img03',
    title: 'React & Node Full Stack Bootcamp',
    author: 'Admin',
    duration: '10 Weeks',
    studentCount: 245,
    originalPrice: '$79.0',
    currentPrice: '$49.0',
    isFeatured: false,
    instructor: 'Admin',
    filterCategories: ['academy', 'university'],
    level: 'expert',
    reviewStars: 5,
  },
  {
    id: 10,
    categoryId: 4,
    imageKey: 'featuredcourses_img04',
    title: 'Social Media Marketing Strategy',
    author: 'Admin',
    duration: '3 Weeks',
    studentCount: 178,
    originalPrice: '$39.0',
    currentPrice: 'Free',
    isFeatured: false,
    instructor: 'Admin',
    filterCategories: ['commercial', 'studio'],
    level: 'beginner',
    reviewStars: 3,
  },
  {
    id: 11,
    categoryId: 5,
    imageKey: 'featuredcourses_img05',
    title: 'Watercolor Painting for Beginners',
    author: 'Admin',
    duration: '5 Weeks',
    studentCount: 56,
    originalPrice: '$24.0',
    currentPrice: '$15.0',
    isFeatured: false,
    instructor: 'Admin',
    filterCategories: ['single-family', 'shop'],
    level: 'beginner',
    reviewStars: 4,
  },
  {
    id: 12,
    categoryId: 6,
    imageKey: 'featuredcourses_img06',
    title: 'Guitar Basics in 21 Days',
    author: 'Admin',
    duration: '3 Weeks',
    studentCount: 203,
    originalPrice: null,
    currentPrice: 'Free',
    isFeatured: false,
    instructor: 'Admin',
    filterCategories: ['educate', 'academy'],
    level: 'beginner',
    reviewStars: 5,
  },
  {
    id: 13,
    categoryId: 7,
    imageKey: 'featuredcourses_img01',
    title: 'Email Marketing That Converts',
    author: 'Admin',
    duration: '2 Weeks',
    studentCount: 134,
    originalPrice: '$19.0',
    currentPrice: 'Free',
    isFeatured: false,
    instructor: 'Admin',
    filterCategories: ['office', 'commercial'],
    level: 'intermediate',
    reviewStars: 4,
  },
  {
    id: 14,
    categoryId: 8,
    imageKey: 'featuredcourses_img02',
    title: 'Spanish Conversation A1–A2',
    author: 'Admin',
    duration: '8 Weeks',
    studentCount: 67,
    originalPrice: '$35.0',
    currentPrice: '$25.0',
    isFeatured: false,
    instructor: 'Admin',
    filterCategories: ['university', 'educate'],
    level: 'beginner',
    reviewStars: 3,
  },
  {
    id: 15,
    categoryId: 9,
    imageKey: 'featuredcourses_img03',
    title: 'Mindfulness & Stress Management',
    author: 'Admin',
    duration: '1 Week',
    studentCount: 412,
    originalPrice: '$15.0',
    currentPrice: 'Free',
    isFeatured: false,
    instructor: 'Admin',
    filterCategories: ['studio', 'shop'],
    level: 'all',
    reviewStars: 5,
  },
  {
    id: 16,
    categoryId: 10,
    imageKey: 'featuredcourses_img04',
    title: 'Cloud Computing with AWS',
    author: 'Admin',
    duration: '12 Weeks',
    studentCount: 198,
    originalPrice: '$99.0',
    currentPrice: '$69.0',
    isFeatured: false,
    instructor: 'Admin',
    filterCategories: ['academy', 'university'],
    level: 'expert',
    reviewStars: 4,
  },
  {
    id: 17,
    categoryId: 1,
    imageKey: 'featuredcourses_img05',
    title: 'Lightroom Editing Workflow',
    author: 'Admin',
    duration: '2 Weeks',
    studentCount: 95,
    originalPrice: '$29.0',
    currentPrice: '$19.0',
    isFeatured: false,
    instructor: 'Admin',
    filterCategories: ['commercial', 'office'],
    level: 'intermediate',
    reviewStars: 4,
  },
  {
    id: 18,
    categoryId: 3,
    imageKey: 'featuredcourses_img06',
    title: 'Python Data Analysis with Pandas',
    author: 'Admin',
    duration: '6 Weeks',
    studentCount: 287,
    originalPrice: '$59.0',
    currentPrice: 'Free',
    isFeatured: false,
    instructor: 'Admin',
    filterCategories: ['educate', 'academy'],
    level: 'intermediate',
    reviewStars: 5,
  },
]

/** Bộ lọc sidebar trang All Courses (mock — sau gắn API) */
export const courseListFilters = {
  categories: [
    { id: 'commercial', label: 'Commercial', count: 15 },
    { id: 'office', label: 'Office', count: 15 },
    { id: 'shop', label: 'Shop', count: 15 },
    { id: 'educate', label: 'Educate', count: 15 },
    { id: 'academy', label: 'Academy', count: 15 },
    { id: 'single-family', label: 'Single family home', count: 15 },
    { id: 'studio', label: 'Studio', count: 15 },
    { id: 'university', label: 'University', count: 15 },
  ],
  prices: [
    { id: 'all', label: 'All', count: 15 },
    { id: 'free', label: 'Free', count: 15 },
    { id: 'paid', label: 'Paid', count: 15 },
  ],
  reviews: [
    { id: 5, label: '5 stars', count: '(1,025)' },
    { id: 4, label: '4 stars', count: '(1,025)' },
    { id: 3, label: '3 stars', count: '(1,025)' },
    { id: 2, label: '2 stars', count: '(1,025)' },
    { id: 1, label: '1 star', count: '(1,025)' },
  ],
  levels: [
    { id: 'all', label: 'All levels', count: 15 },
    { id: 'beginner', label: 'Beginner', count: 15 },
    { id: 'intermediate', label: 'Intermidiate', count: 15 },
    { id: 'expert', label: 'Expert', count: 15 },
  ],
}

export {
  courseCurriculumIntro,
  courseCurriculumModules,
} from './curriculumDefaults.js'

export const courseAdminProfile = {
  name: 'Admin',
  avatarInitials: 'AD',
  shortBio:
    'Admin manages and publishes courses on EduPress. With experience in WordPress and LearnPress, Admin helps learners build and sell online courses effectively.',
  extendedBio:
    'Admin manages and publishes courses on EduPress. With experience in WordPress and LearnPress, Admin helps learners build and sell online courses effectively. You can follow Admin on social channels for updates, tips, and new course announcements.',
}

export const courseFaqs = [
  {
    id: 1,
    question: 'What Does Royalty Free Mean?',
    answer:
      'Royalty free means you pay once for a license and can use the item without paying ongoing royalties for each use, subject to the license terms.',
  },
  {
    id: 2,
    question: 'What Does Royalty Free Mean?',
    answer:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
  },
  {
    id: 3,
    question: 'What Does Royalty Free Mean?',
    answer:
      'You can use licensed assets in your online courses, marketing pages, and student materials as long as you follow the platform usage guidelines.',
  },
  {
    id: 4,
    question: 'What Does Royalty Free Mean?',
    answer:
      'If you need extended commercial rights, check the license details on the product page or contact Admin for clarification before publishing.',
  },
]

export const courseReviewsSummary = {
  average: 4.0,
  totalRatings: '146,951',
  breakdown: [
    { stars: 5, percent: 90 },
    { stars: 4, percent: 5 },
    { stars: 3, percent: 2 },
    { stars: 2, percent: 2 },
    { stars: 1, percent: 1 },
  ],
}

const reviewBody =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'

export const courseReviews = [
  { id: 1, name: 'Laura Hipster', initials: 'LH', date: 'October 03, 2022', content: reviewBody },
  { id: 2, name: 'Laura Hipster', initials: 'LH', date: 'October 03, 2022', content: reviewBody },
  { id: 3, name: 'Laura Hipster', initials: 'LH', date: 'October 03, 2022', content: reviewBody },
  { id: 4, name: 'John Smith', initials: 'JS', date: 'September 18, 2022', content: reviewBody },
  { id: 5, name: 'Emily Clark', initials: 'EC', date: 'September 02, 2022', content: reviewBody },
  { id: 6, name: 'Michael Brown', initials: 'MB', date: 'August 21, 2022', content: reviewBody },
  { id: 7, name: 'Sarah Wilson', initials: 'SW', date: 'August 10, 2022', content: reviewBody },
  { id: 8, name: 'David Lee', initials: 'DL', date: 'July 29, 2022', content: reviewBody },
  { id: 9, name: 'Anna Taylor', initials: 'AT', date: 'July 15, 2022', content: reviewBody },
]

export const courseTabDummyContent = {
  overview:
    'You will learn how to build a complete LMS website using the LearnPress plugin. This course covers installation, course creation, quizzes, student enrollment, and payment integration. Suitable for beginners who want to launch an online education platform quickly.',
}

export function getCategoryIconUrl(iconKey) {
  return media.categoryIcons[iconKey] ?? media.categoryIcons.cate_ic01
}

export { getCourseImageUrl } from '../utils/courseImageRegistry.js'

export function getArticleImageUrl(imageKey) {
  return media.articleImages[imageKey] ?? media.articleImages.latestarticles_img01
}

export function getFooterSocialIconUrl(iconKey) {
  return media.footerSocialIcons[iconKey] ?? media.footerSocialIcons.ft_ic01
}

// --- Export cho UI hiện tại ---
export const topCategories = categories

// --- Các section khác (giữ nguyên) ---
export const stats = [
  { id: 1, value: '25K+', label: 'Active Students' },
  { id: 2, value: '899', label: 'Total Courses' },
  { id: 3, value: '158', label: 'Instructor' },
  { id: 4, value: '100%', label: 'Satisfaction Rate' },
]

export const certifications = [
  'Certification',
  'Certification',
  'Certification',
  'Certification',
]

export const latestArticlesSection = {
  title: 'Latest Articles',
  subtitle: 'Explore our Free Articles',
  buttonText: 'All Articles',
}

export const articles = [
  {
    id: 1,
    imageKey: 'latestarticles_img01',
    title: 'Best LearnPress WordPress Theme Collection For 2023',
    date: 'Jan 24, 2023',
    excerpt:
      'Looking for an amazing & well-functional LearnPress WordPress Theme?…',
  },
  {
    id: 2,
    imageKey: 'latestarticles_img02',
    title: 'Best LearnPress WordPress Theme Collection For 2023',
    date: 'Jan 24, 2023',
    excerpt:
      'Looking for an amazing & well-functional LearnPress WordPress Theme?…',
  },
  {
    id: 3,
    imageKey: 'latestarticles_img03',
    title: 'Best LearnPress WordPress Theme Collection For 2023',
    date: 'Jan 24, 2023',
    excerpt:
      'Looking for an amazing & well-functional LearnPress WordPress Theme?…',
  },
]

export const feedbacks = [
  {
    id: 1,
    quote:
      'I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound',
    name: 'Roe Smith',
    role: 'Designer',
  },
  {
    id: 2,
    quote:
      'I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound',
    name: 'Roe Smith',
    role: 'Designer',
  },
  {
    id: 3,
    quote:
      'I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound',
    name: 'Roe Smith',
    role: 'Designer',
  },
  {
    id: 4,
    quote:
      'I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound',
    name: 'Roe Smith',
    role: 'Designer',
  },
]

// --- Footer (all pages qua PublicLayout) ---
export const footerBrand = {
  description:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
}

export const footerGetHelpLinks = [
  { id: 1, label: 'Contact Us', href: '#' },
  { id: 2, label: 'Latest Articles', href: '/' },
  { id: 3, label: 'FAQ', href: '#' },
]

export const footerProgramLinks = [
  { id: 1, label: 'Art & Design', href: '#' },
  { id: 2, label: 'Business', href: '#' },
  { id: 3, label: 'IT & Software', href: '#' },
  { id: 4, label: 'Languages', href: '#' },
  { id: 5, label: 'Programming', href: '#' },
]

export const footerContact = {
  address: 'Beside BBCC Tower, Mymensingh, Bangladesh',
  tel: '+123 45 67 8910',
  mail: 'yourmail@info.com',
}

export const footerSocialLinks = [
  { id: 1, iconKey: 'ft_ic01', label: 'Facebook', href: '#' },
  { id: 2, iconKey: 'ft_ic02', label: 'Pinterest', href: '#' },
  { id: 3, iconKey: 'ft_ic03', label: 'X', href: '#' },
  { id: 4, iconKey: 'ft_ic04', label: 'Instagram', href: '#' },
  { id: 5, iconKey: 'ft_ic05', label: 'YouTube', href: '#' },
]

export const footerCopyright =
  'Copyright © 2024 LearnPress LMS | Powered by ThimPress'

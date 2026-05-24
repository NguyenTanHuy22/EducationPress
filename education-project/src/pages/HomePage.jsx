import mv from '../assets/mv.jpg'
import bannerBg from '../assets/banner_bg.jpg'
import bannerIc from '../assets/banner_ic.png'
import bannerBgPc from '../assets/banner_bg_pc.jpg'
import banner02Bg from '../assets/banner02_bg.jpg'
import banner03Bg from '../assets/banner03_bg.jpg'
import banner03Ic from '../assets/banner03_ic.png'
import feedbackIcon from '../assets/feedback_ic.png'
import learningSectionImg from '../assets/learning_section_img.png'
import checkedIcon from '../assets/checked_ic.svg'
import { CourseCard } from '../components/ui/CourseCard.jsx'
import { CategoryCard } from '../components/ui/CategoryCard.jsx'
import { ArticleCard } from '../components/ui/ArticleCard.jsx'
import { SectionHeading } from '../components/ui/SectionHeading.jsx'
import {
  getArticlesFromApi,
  getCategories,
  getFeaturedCourses,
  getFeedbacksFromApi,
  getStatsFromApi,
} from '../api/api_data.js'

function PromoBannerContent() {
  return (
    <>
      <p className="mb-2 text-xs font-medium uppercase tracking-wide text-foreground md:text-sm">
        GET MORE POWER FROM
      </p>
      <h3 className="mb-4 text-2xl font-semibold leading-tight text-ink md:text-3xl lg:text-4xl exo-font">
        LearnPress Add-Ons
      </h3>
      <p className="mb-6 text-sm leading-relaxed text-foreground md:text-base">
        The next level of LearnPress - LMS WordPress Plugin. More Powerful,
        Flexible and Magical Inside.
      </p>
      <button type="button" className="btn-primary">
        Explorer Course
      </button>
    </>
  )
}

export default function HomePage() {
  const featuredCourses = getFeaturedCourses()
  const categories = getCategories()
  const stats = getStatsFromApi()
  const feedbacks = getFeedbacksFromApi()
  const articles = getArticlesFromApi()

  return (
    <main>
      <section
        className="section-default flex min-h-[700px] w-full max-w-none items-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${mv})` }}
      >
        <div className="container-default">
          <div className="flex flex-col justify-center">
            <h1 className="exo-font mb-4 max-w-md text-3xl font-semibold leading-tight text-ink md:text-5xl">
              Build Skills With Online Course
            </h1>
            <p className="mb-6 max-w-md text-foreground">
              We denounce with righteous indignation and dislike men who are so beguiled
              and demoralized that cannot trouble.
            </p>
            <button type="button" className="btn-primary max-w-fit">
              Posts comment
            </button>
          </div>
        </div>
      </section>

      <section className="section-default">
        <div className="container-default">
          <SectionHeading
            title="Top Categories"
            subtitle="Explore our Popular Categories"
            buttonText="All categories"
          />
          <div className="grid grid-cols-2 gap-[30px] md:grid-cols-5">
            {categories.map((item) => (
              <CategoryCard
                key={item.id}
                name={item.name}
                iconKey={item.iconKey}
                courseCount={item.courseCount}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-default">
        <div className="container-default">
          <SectionHeading title="Featured Courses" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course) => (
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
                courseTo={`/courses/${course.id}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-default pt-4">
        <div className="container-default">
          <div
            className="overflow-hidden rounded-3xl bg-cover bg-center bg-no-repeat md:hidden"
            style={{ backgroundImage: `url(${bannerBg})` }}
          >
            <div className="flex flex-col gap-8 px-6 py-10">
              <PromoBannerContent />
              <div className="flex justify-center">
                <img
                  src={bannerIc}
                  alt=""
                  className="h-auto w-full max-w-[400px] object-contain mix-blend-darken"
                />
              </div>
            </div>
          </div>
          <div
            className="hidden overflow-hidden rounded-3xl bg-cover bg-center bg-no-repeat md:block"
            style={{ backgroundImage: `url(${bannerBgPc})` }}
          >
            <div className="flex min-h-[280px] items-center px-10 py-12 lg:min-h-[320px] lg:px-14 lg:py-14">
              <div className="max-w-md">
                <PromoBannerContent />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-default pt-4">
        <div className="container-default">
          <div className="grid justify-items-center gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((item) => (
              <article
                key={item.id}
                className="flex w-full max-w-[300px] flex-col items-center justify-center gap-4 rounded-2xl bg-canvas px-0 py-[50px] text-center"
              >
                <h3 className="exo-font text-3xl font-semibold leading-none text-primary md:text-4xl">
                  {item.value}
                </h3>
                <p className="text-base font-medium text-ink">{item.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-default">
        <div className="container-default grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="flex justify-center lg:justify-start">
            <img
              src={learningSectionImg}
              alt=""
              className="h-auto w-full max-w-[560px] object-contain mix-blend-screen"
            />
          </div>
          <div>
            <h2 className="exo-font mb-4 max-w-sm text-2xl font-semibold leading-tight text-ink md:text-3xl lg:text-4xl">
              Grow Us Your Skill With LearnPress LMS
            </h2>
            <p className="mb-6 text-base leading-relaxed text-foreground">
              We denounce with righteous indignation and dislike men who are so beguiled
              and demoralized that cannot trouble.
            </p>
            <ul className="mb-8 space-y-3">
              <li className="flex items-center gap-3">
                <img src={checkedIcon} alt="" className="h-[9px] w-3 shrink-0" aria-hidden />
                <span className="text-base text-ink">Certification</span>
              </li>
              <li className="flex items-center gap-3">
                <img src={checkedIcon} alt="" className="h-[9px] w-3 shrink-0" aria-hidden />
                <span className="text-base text-ink">Certification</span>
              </li>
              <li className="flex items-center gap-3">
                <img src={checkedIcon} alt="" className="h-[9px] w-3 shrink-0" aria-hidden />
                <span className="text-base text-ink">Certification</span>
              </li>
              <li className="flex items-center gap-3">
                <img src={checkedIcon} alt="" className="h-[9px] w-3 shrink-0" aria-hidden />
                <span className="text-base text-ink">Certification</span>
              </li>
            </ul>
            <button type="button" className="btn-primary">
              Explorer Course
            </button>
          </div>
        </div>
      </section>

      <section className="section-default pt-4">
        <div className="container-default">
          <div
            className="flex min-h-[300px] flex-col items-center justify-center overflow-hidden rounded-3xl bg-cover bg-center bg-no-repeat px-6 py-12 text-center sm:min-h-[340px] md:px-10 md:py-16"
            style={{ backgroundImage: `url(${banner02Bg})` }}
          >
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink md:text-sm">
              PROVIDING AMAZING
            </p>
            <h3 className="exo-font mb-4 max-w-2xl text-2xl font-semibold leading-tight text-ink md:text-3xl lg:text-4xl">
              Education Wordpress Theme
            </h3>
            <p className="mb-8 max-w-xl text-sm leading-relaxed text-foreground md:text-base">
              The next level of LMS WordPress Theme. Learn anytime and anywhere.
            </p>
            <button type="button" className="btn-primary shadow-md">
              Explorer Course
            </button>
          </div>
        </div>
      </section>

      <section className="section-default">
        <div className="container-default">
          <header className="mb-10 text-center">
            <h2 className="exo-font text-2xl font-semibold text-ink md:text-3xl">
              Student Feedbacks
            </h2>
            <p className="mt-2 text-base text-foreground">
              What Students Say About Academy LMS
            </p>
          </header>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {feedbacks.map((item) => (
              <article key={item.id} className="rounded-2xl border border-line bg-surface p-6">
                <img src={feedbackIcon} alt="" className="mb-4 h-auto w-8 object-contain" aria-hidden />
                <p className="mb-6 text-sm leading-6">{item.quote}</p>
                <div>
                  <h3 className="text-sm font-semibold text-ink">{item.name}</h3>
                  <p className="mt-1 text-sm text-muted">{item.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-default pt-4">
        <div className="container-default">
          <div
            className="flex min-h-[250px] items-center overflow-hidden rounded-2xl bg-cover bg-center bg-no-repeat px-6 py-8 md:rounded-3xl md:px-10 md:py-10 lg:px-12"
            style={{ backgroundImage: `url(${banner03Bg})` }}
          >
            <div className="flex w-full flex-col items-center gap-6 md:flex-row md:items-center md:justify-between md:gap-8">
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-5">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-surface shadow-sm md:h-[88px] md:w-[88px]">
                  <img src={banner03Ic} alt="" className="h-12 w-12 object-contain md:h-14 md:w-14" />
                </div>
                <h3 className="exo-font text-center text-xl font-semibold text-ink sm:text-left md:text-2xl lg:text-3xl">
                  Let&apos;s Start With Academy LMS
                </h3>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <button
                  type="button"
                  className="cursor-pointer rounded-full border-2 border-primary bg-transparent px-6 py-2.5 text-sm font-semibold text-primary transition hover:border-primary-hover hover:bg-primary-hover hover:text-surface md:px-8 md:text-base"
                >
                  I&apos;m A Student
                </button>
                <button type="button" className="btn-primary px-6 shadow-md md:px-8">
                  Become An Instructor
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-default">
        <div className="container-default">
          <SectionHeading
            title='Latest Articles'
            subtitle='Explore our Free Articles'
            buttonText='All Articles'
          />
          <div className="grid gap-8 md:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard
                key={article.id}
                imageKey={article.imageKey}
                title={article.title}
                date={article.date}
                excerpt={article.excerpt}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

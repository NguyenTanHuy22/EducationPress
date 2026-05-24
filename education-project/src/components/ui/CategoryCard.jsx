import { getCategoryIconUrl } from '../../api/api_data.js'

export function CategoryCard({ name, iconKey, courseCount }) {
  const src = getCategoryIconUrl(iconKey)

  return (
    <article className="card-default group text-center cursor-pointer">
      <img
        src={src}
        alt=""
        className="mx-auto mb-3 h-12 w-[32px] object-contain"
      />
      <h3 className="text-[20px] font-semibold text-ink group-hover:text-primary transition-colors duration-300">{name}</h3>
      <p className="text-[18px] text-muted">{courseCount} Courses</p>
    </article>
  )
}

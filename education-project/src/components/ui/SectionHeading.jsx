export function SectionHeading({ title, subtitle , buttonText }) {
  return (
    <div className="mb-6 flex items-center justify-between gap-4">
      <div>
        <h2 className="text-[32px] font-semibold text-ink">{title}</h2>
        <p className="subtitle-default text-[18px] text-foreground">{subtitle}</p>
      </div>
      <button type="button" className="btn-outline">
        {buttonText}
      </button>
    </div>
  )
}

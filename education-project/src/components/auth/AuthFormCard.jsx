export function AuthFormCard(props) {
  const title = props.title
  const children = props.children

  return (
    <div className="rounded-2xl border border-line bg-surface p-8 shadow-sm md:p-10">
      <h1 className="text-3xl font-bold text-ink md:text-4xl">{title}</h1>
      <div className="mt-8">{children}</div>
    </div>
  )
}

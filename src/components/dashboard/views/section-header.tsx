export function SectionHeader({
  title,
  description,
  live = false,
}: {
  title: string
  description: string
  live?: boolean
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-3xl font-bold tracking-tight">{title}</h2>

        {live && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Live
          </span>
        )}
      </div>

      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}
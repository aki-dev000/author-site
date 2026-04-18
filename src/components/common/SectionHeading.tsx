export function SectionHeading({
  title,
  subtitle,
}: {
  title: string
  subtitle?: string
}) {
  return (
    <div className="text-center mb-12">
      <h2
        className="text-2xl md:text-3xl font-semibold tracking-wide"
        style={{ fontFamily: 'var(--font-noto-serif)' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-sm text-muted">{subtitle}</p>
      )}
      <div className="mt-4 mx-auto w-16 h-px bg-accent-primary opacity-60" />
    </div>
  )
}

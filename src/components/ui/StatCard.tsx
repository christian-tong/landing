type StatCardProps = {
  value: string
  label: string
}

function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.045] px-5 py-5 backdrop-blur-sm">
      <p className="text-2xl font-semibold text-white">{value}</p>
      <p className="mt-2 text-sm leading-6 text-[var(--color-text-soft)]">
        {label}
      </p>
    </div>
  )
}

export default StatCard

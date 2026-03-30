import type { LucideIcon } from 'lucide-react'

type ContactInfoCardProps = {
  icon: LucideIcon
  value: string
}

function ContactInfoCard({ icon: Icon, value }: ContactInfoCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-4">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent-soft)]">
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-slate-200">{value}</p>
    </div>
  )
}

export default ContactInfoCard

import { ArrowRight, type LucideIcon } from 'lucide-react'

type ServiceCardProps = {
  icon: LucideIcon
  title: string
  description: string
}

function ServiceCard({ icon: Icon, title, description }: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.025))] p-7 shadow-[0_18px_40px_rgba(0,0,0,0.16)] transition duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/30 hover:shadow-[0_0_28px_rgba(47,169,160,0.16)]">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/10 text-[var(--color-accent-soft)]">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="mt-6 min-h-[4rem] text-2xl font-semibold text-white">
        {title}
      </h3>
      <p className="mt-4 flex-1 text-base leading-7 text-[var(--color-text-soft)]">
        {description}
      </p>
      <div className="mt-8 flex items-center gap-2 text-sm font-medium text-[var(--color-accent-soft)] transition group-hover:gap-3">
        Conocer mas
        <ArrowRight className="h-4 w-4" />
      </div>
    </article>
  )
}

export default ServiceCard

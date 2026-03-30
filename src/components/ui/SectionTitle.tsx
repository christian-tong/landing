import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { fadeUp, inView } from '../../lib/animations'

type SectionTitleProps = {
  eyebrow: string
  title: string
  description: string
  align?: 'center' | 'left'
}

function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionTitleProps) {
  const alignment =
    align === 'left' ? 'max-w-3xl text-left' : 'mx-auto max-w-3xl text-center'

  return (
    <motion.div
      variants={fadeUp}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={alignment}
      {...inView}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-accent-soft)]">
        <Sparkles className="h-4 w-4" />
        {eyebrow}
      </span>
      <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-7 text-[var(--color-text-soft)] md:text-lg">
        {description}
      </p>
    </motion.div>
  )
}

export default SectionTitle

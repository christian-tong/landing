import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import Container from '../components/ui/Container'
import SectionTitle from '../components/ui/SectionTitle'
import { valueProps } from '../data/siteContent'
import { fadeUp, inView } from '../lib/animations'

function ValueSection() {
  return (
    <section id="value" className="relative py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionTitle
              eyebrow="Propuesta de valor"
              title="Una arquitectura de confianza para decisiones criticas"
              description="Combinamos especializacion tecnica, enfoque consultivo y acompanamiento cercano para convertir tecnologia en una ventaja competitiva sostenible."
              align="left"
            />
          </div>
          <div className="grid gap-5">
            {valueProps.map((item, index) => (
              <motion.div
                key={item}
                variants={fadeUp}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="flex items-start gap-4 rounded-[1.6rem] border border-white/10 bg-slate-950/35 p-6"
                {...inView}
              >
                <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-[var(--color-accent)]" />
                <p className="text-lg leading-8 text-slate-200">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ValueSection

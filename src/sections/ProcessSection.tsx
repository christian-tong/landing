import { motion } from 'framer-motion'
import Container from '../components/ui/Container'
import SectionTitle from '../components/ui/SectionTitle'
import { steps } from '../data/siteContent'
import { fadeUp, inView } from '../lib/animations'

function ProcessSection() {
  return (
    <section id="process" className="relative py-20">
      <Container>
        <SectionTitle
          eyebrow="Proceso"
          title="Un recorrido claro desde el analisis hasta la continuidad operativa"
          description="Trabajamos con una metodologia visible para dar orden, trazabilidad y confianza a cada etapa del proyecto."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              variants={fadeUp}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="relative rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-6"
              {...inView}
            >
              <div className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 text-sm font-semibold text-[var(--color-accent-soft)]">
                0{index + 1}
              </div>
              <div className="pt-16">
                <h3 className="text-2xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--color-text-soft)]">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default ProcessSection

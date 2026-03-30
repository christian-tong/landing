import { motion } from 'framer-motion'
import Container from '../components/ui/Container'
import { aboutHighlights } from '../data/siteContent'
import { fadeUp, inView } from '../lib/animations'

function AboutSection() {
  return (
    <section className="relative py-16">
      <Container>
        <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/[0.045] p-8 backdrop-blur-md lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            {...inView}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-accent-soft)]">
              Sobre la empresa
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
              Tecnologia orientada a resultados, confianza y continuidad
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--color-text-soft)]">
              En T&C Technology Group impulsamos la transformacion digital
              mediante soluciones tecnologicas escalables, seguras y orientadas
              a resultados para organizaciones que buscan crecer con una base TI
              solida.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1"
            {...inView}
          >
            {aboutHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-slate-950/35 p-5"
              >
                <p className="font-semibold text-white">{item.title}</p>
                <p className="mt-2 text-sm leading-6 text-[var(--color-text-soft)]">
                  {item.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default AboutSection

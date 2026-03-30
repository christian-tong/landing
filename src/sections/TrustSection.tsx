import { motion } from 'framer-motion'
import Container from '../components/ui/Container'
import SectionTitle from '../components/ui/SectionTitle'
import { trustLogos } from '../data/siteContent'
import { fadeUp, inView } from '../lib/animations'

function TrustSection() {
  return (
    <section className="relative py-20">
      <Container>
        <SectionTitle
          eyebrow="Confianza"
          title="Empresas que confian en nosotros"
          description="Marcas de referencia para representar el espacio de clientes corporativos, integradores y operaciones regionales."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {trustLogos.map((name, index) => (
            <motion.div
              key={name}
              variants={fadeUp}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="rounded-2xl border border-white/10 bg-white/[0.045] px-6 py-5 text-center text-sm font-semibold uppercase tracking-[0.25em] text-[var(--color-text-soft)]"
              {...inView}
            >
              {name}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default TrustSection

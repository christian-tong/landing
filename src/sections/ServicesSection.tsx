import { motion } from 'framer-motion'
import Container from '../components/ui/Container'
import SectionTitle from '../components/ui/SectionTitle'
import ServiceCard from '../components/ui/ServiceCard'
import { services } from '../data/siteContent'
import { fadeUp, inView } from '../lib/animations'

function ServicesSection() {
  return (
    <section id="services" className="relative py-20">
      <Container>
        <SectionTitle
          eyebrow="Servicios"
          title="Capacidades para modernizar, proteger y escalar tu operacion"
          description="Una oferta integral para empresas que necesitan alinear infraestructura, software, seguridad y estrategia en un solo socio tecnologico."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={fadeUp}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              className="h-full"
              {...inView}
            >
              <ServiceCard {...service} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default ServicesSection

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Container from '../components/ui/Container'
import ContactInfoCard from '../components/ui/ContactInfoCard'
import { contactItems, services } from '../data/siteContent'
import { fadeUp, inView } from '../lib/animations'

function ContactSection() {
  return (
    <section id="contact" className="relative py-20 lg:pb-28">
      <Container>
        <div className="grid gap-8 rounded-[2.25rem] border border-white/10 bg-[linear-gradient(135deg,rgba(15,23,42,0.96),rgba(28,39,58,0.92),rgba(12,18,31,0.96))] p-8 shadow-[0_26px_80px_rgba(0,0,0,0.3)] lg:grid-cols-[0.85fr_1.15fr] lg:p-10">
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            {...inView}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[var(--color-accent-soft)]">
              Contacto
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-white md:text-5xl">
              Agenda una consultoria gratuita
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[var(--color-text-soft)]">
              Conversemos sobre tus objetivos de cloud, desarrollo, seguridad o
              infraestructura y construyamos una hoja de ruta accionable.
            </p>

            <div className="mt-8 space-y-4">
              {contactItems.map((item) => (
                <ContactInfoCard key={item.value} {...item} />
              ))}
            </div>
          </motion.div>

          <motion.form
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid gap-4 rounded-[1.8rem] border border-white/10 bg-black/15 p-6 backdrop-blur-md"
            {...inView}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm text-[var(--color-text-soft)]">
                Nombre
                <input
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)]/40"
                  placeholder="Tu nombre"
                />
              </label>
              <label className="grid gap-2 text-sm text-[var(--color-text-soft)]">
                Empresa
                <input
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)]/40"
                  placeholder="Nombre de tu empresa"
                />
              </label>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm text-[var(--color-text-soft)]">
                Email
                <input
                  type="email"
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)]/40"
                  placeholder="tu@empresa.com"
                />
              </label>
              <label className="grid gap-2 text-sm text-[var(--color-text-soft)]">
                Telefono
                <input
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)]/40"
                  placeholder="+51"
                />
              </label>
            </div>
            <label className="grid gap-2 text-sm text-[var(--color-text-soft)]">
              Servicio de interes
              <select className="rounded-2xl border border-white/10 bg-[var(--color-panel)] px-4 py-3 text-white outline-none transition focus:border-[var(--color-accent)]/40">
                {services.map((service) => (
                  <option key={service.title}>{service.title}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm text-[var(--color-text-soft)]">
              Cuentanos tu necesidad
              <textarea
                rows={5}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)]/40"
                placeholder="Describe brevemente el reto o proyecto que quieres abordar."
              />
            </label>
            <button
              type="button"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(90deg,#2FA9A0,#8FB6D1)] px-6 py-4 text-sm font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(143,182,209,0.24)]"
            >
              Enviar solicitud
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.form>
        </div>
      </Container>
    </section>
  )
}

export default ContactSection

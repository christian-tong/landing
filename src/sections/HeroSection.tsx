import { motion } from 'framer-motion'
import { ArrowRight, ChevronRight, ShieldCheck } from 'lucide-react'
import logo from '../assets/LOGO_T&C_TECHNOLOGY_GROUP.svg'
import { dashboardLayers, heroStats } from '../data/siteContent'
import Container from '../components/ui/Container'
import StatCard from '../components/ui/StatCard'

function HeroSection() {
  return (
    <section className="relative">
      <Container className="flex min-h-[calc(100vh-96px)] flex-col gap-12 pb-20 pt-10 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-[var(--color-accent-soft)]">
            Tecnologia empresarial para Peru y LATAM
          </span>

          <div className="mt-8 flex items-center gap-4">
            <span className="brand-logo-surface">
              <img
                src={logo}
                alt="Logo T & C Technology Group S.A.C."
                className="h-14 w-auto"
              />
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
          </div>

          <h1 className="mt-8 text-5xl font-semibold leading-tight tracking-[-0.04em] text-white md:text-6xl xl:text-7xl">
            Transformamos tu negocio con tecnologia inteligente
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-text-soft)] md:text-xl">
            Soluciones en cloud, software y ciberseguridad para empresas
            modernas que necesitan operar con seguridad, escalabilidad y una
            vision clara de crecimiento.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-7 py-4 text-sm font-semibold text-slate-950 shadow-[0_0_20px_rgba(47,169,160,0.18)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(47,169,160,0.24)]"
            >
              Solicitar asesoria
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:border-[var(--color-accent)]/25 hover:bg-white/[0.08]"
            >
              Ver servicios
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {heroStats.map(([value, label]) => (
              <StatCard key={label} value={value} label={label} />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
          className="relative w-full"
        >
          <div className="absolute inset-0 rounded-[2rem] bg-[linear-gradient(135deg,rgba(143,182,209,0.14),rgba(47,169,160,0.04),rgba(15,23,42,0.18))] blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[var(--color-panel)] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl lg:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(143,182,209,0.16),_transparent_36%),linear-gradient(180deg,rgba(255,255,255,0.06),transparent)]" />
            <div className="relative">
              <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">Dashboard ejecutivo</p>
                  <p className="mt-1 text-lg font-semibold text-white">
                    Infraestructura segura y conectada
                  </p>
                </div>
                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  Operativo
                </span>
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border border-[var(--color-accent)]/16 bg-[linear-gradient(180deg,rgba(30,41,59,0.8),rgba(15,23,42,0.7))] p-5">
                  <p className="text-sm text-[var(--color-accent-soft)]/90">Cloud readiness</p>
                  <p className="mt-3 text-4xl font-semibold text-white">87%</p>
                  <div className="mt-4 h-2 rounded-full bg-white/10">
                    <div className="h-2 w-[87%] rounded-full bg-[linear-gradient(90deg,#2FA9A0,#8FB6D1)]" />
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-sm text-[var(--color-text-muted)]">Alertas resueltas</p>
                  <p className="mt-3 text-4xl font-semibold text-white">1.2K</p>
                  <p className="mt-4 text-sm leading-6 text-[var(--color-text-soft)]">
                    Observabilidad, respuesta y trazabilidad para entornos criticos.
                  </p>
                </div>
              </div>

              <div className="mt-4 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))]">
                <div className="grid gap-4 border-b border-white/8 p-5 xl:grid-cols-[1.2fr_0.8fr]">
                  <div>
                    <p className="text-sm text-[var(--color-text-muted)]">Capas de servicio</p>
                    <p className="text-lg font-semibold text-white">
                      Ecosistema tecnologico integrado
                    </p>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl bg-black/10 px-4 py-3">
                    <ShieldCheck className="h-9 w-9 text-[var(--color-accent-soft)]" />
                    <p className="text-sm leading-6 text-[var(--color-text-soft)]">
                      Seguridad y continuidad para operaciones criticas
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 p-5 md:grid-cols-2 xl:grid-cols-3">
                  {dashboardLayers.map((item) => (
                    <div
                      key={item.title}
                      className="flex h-full flex-col gap-4 rounded-2xl border border-white/8 bg-slate-950/30 px-4 py-4"
                    >
                      <div>
                        <p className="font-medium text-white">{item.title}</p>
                        <p className="text-sm text-[var(--color-text-muted)]">{item.description}</p>
                      </div>
                      <div className="h-3 w-full rounded-full bg-white/8">
                        <div className="h-3 rounded-full bg-[linear-gradient(90deg,#8FB6D1,#2FA9A0)]" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}

export default HeroSection

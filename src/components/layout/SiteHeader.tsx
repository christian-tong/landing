import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import logo from '../../assets/LOGO_T&C_TECHNOLOGY_GROUP.svg'
import { navigationLinks } from '../../data/siteContent'
import Container from '../ui/Container'

function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[rgba(11,17,32,0.72)] backdrop-blur-xl">
      <Container className="py-4">
        <div className="flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3">
            <span className="brand-logo-surface">
              <img
                src={logo}
                alt="T & C Technology Group S.A.C."
                className="h-12 w-auto"
              />
            </span>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold tracking-[0.22em] text-white">
                TECHNOLOGY GROUP
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">
                Soluciones tecnologicas corporativas
              </p>
            </div>
          </a>

          <button
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-[var(--color-text-soft)] transition hover:border-[var(--color-accent)]/25 hover:text-white lg:hidden"
            onClick={() => setIsOpen((value) => !value)}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Cerrar menu' : 'Abrir menu'}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <nav className="hidden items-center gap-8 text-sm text-[var(--color-text-soft)] lg:flex">
            {navigationLinks.map((item) => (
              <a
                key={item.href}
                className="transition hover:text-white"
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <AnimatePresence>
          {isOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="lg:hidden"
            >
              <nav className="mt-4 grid gap-2 rounded-[1.5rem] border border-white/10 bg-[rgba(15,23,42,0.96)] p-3 shadow-[0_18px_40px_rgba(0,0,0,0.28)]">
                {navigationLinks.map((item) => (
                  <a
                    key={item.href}
                    className="rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm font-medium text-[var(--color-text-soft)] transition hover:border-[var(--color-accent)]/25 hover:bg-white/[0.07] hover:text-white"
                    href={item.href}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </Container>
    </header>
  )
}

export default SiteHeader

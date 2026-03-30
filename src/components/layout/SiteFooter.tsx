import logo from '../../assets/LOGO_T&C_TECHNOLOGY_GROUP.svg'
import Container from '../ui/Container'

function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/8 py-8">
      <Container className="flex flex-col items-start justify-between gap-4 text-sm text-[var(--color-text-muted)] md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <span className="brand-logo-surface">
            <img
              src={logo}
              alt="T & C Technology Group S.A.C."
              className="h-10 w-auto"
            />
          </span>
          <span>T & C Technology Group S.A.C.</span>
        </div>
        <p>Cloud, software, ciberseguridad e infraestructura para Peru y LATAM.</p>
      </Container>
    </footer>
  )
}

export default SiteFooter

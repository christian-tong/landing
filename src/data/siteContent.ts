import {
  Building2,
  Cloud,
  Cpu,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'

export type ServiceItem = {
  icon: LucideIcon
  title: string
  description: string
}

export type FeatureItem = {
  title: string
  description: string
}

export type StepItem = {
  title: string
  description: string
}

export type ContactItem = {
  icon: LucideIcon
  value: string
}

export const navigationLinks = [
  { href: '#services', label: 'Servicios' },
  { href: '#value', label: 'Valor' },
  { href: '#process', label: 'Proceso' },
  { href: '#contact', label: 'Contacto' },
]

export const heroStats = [
  ['+120', 'proyectos de modernizacion'],
  ['24/7', 'acompanamiento especializado'],
  ['99.9%', 'continuidad operativa diseniada'],
]

export const services: ServiceItem[] = [
  {
    icon: Cloud,
    title: 'Cloud Computing',
    description:
      'Arquitecturas seguras, escalables y preparadas para crecimiento regional.',
  },
  {
    icon: Cpu,
    title: 'Desarrollo de Software',
    description:
      'Aplicaciones a medida orientadas a eficiencia operativa y experiencia digital.',
  },
  {
    icon: ShieldCheck,
    title: 'Ciberseguridad',
    description:
      'Proteccion preventiva, monitoreo y respuesta para entornos empresariales.',
  },
  {
    icon: Building2,
    title: 'Infraestructura TI',
    description:
      'Plataformas robustas para continuidad, rendimiento y disponibilidad.',
  },
  {
    icon: Layers3,
    title: 'Consultoria Tecnologica',
    description:
      'Roadmaps, evaluacion y estrategia para decisiones tecnicas con impacto.',
  },
  {
    icon: GraduationCap,
    title: 'Capacitacion',
    description:
      'Formacion especializada para equipos que necesitan adoptar tecnologia con confianza.',
  },
]

export const aboutHighlights: FeatureItem[] = [
  {
    title: 'Innovacion util',
    description: 'Soluciones que mejoran procesos, control y visibilidad.',
  },
  {
    title: 'Confianza corporativa',
    description: 'Ejecucion clara, segura y con acompanamiento experto.',
  },
]

export const dashboardLayers: FeatureItem[] = [
  {
    title: 'Seguridad',
    description: 'Proteccion multicapa y cumplimiento.',
  },
  {
    title: 'Software',
    description: 'Desarrollo modular para procesos clave.',
  },
  {
    title: 'Infraestructura',
    description: 'Alta disponibilidad y soporte continuo.',
  },
]

export const valueProps = [
  'Seguridad garantizada con enfoque preventivo',
  'Escalabilidad alineada al crecimiento del negocio',
  'Soporte especializado y acompanamiento continuo',
  'Tecnologia de ultima generacion para operaciones criticas',
]

export const trustLogos = [
  'Andes Corp',
  'Nova Red',
  'Inka Data',
  'Pacific ERP',
  'Latam Grid',
]

export const steps: StepItem[] = [
  {
    title: 'Diagnostico',
    description:
      'Evaluamos contexto, riesgos, capacidades y objetivos de negocio.',
  },
  {
    title: 'Diseno de solucion',
    description:
      'Definimos una solucion viable, escalable y alineada al presupuesto.',
  },
  {
    title: 'Implementacion',
    description:
      'Ejecutamos despliegues, integraciones y controles de calidad.',
  },
  {
    title: 'Soporte continuo',
    description:
      'Acompanamos la adopcion con soporte, monitoreo y mejora continua.',
  },
]

export const contactItems: ContactItem[] = [
  { icon: Phone, value: '+51 999 999 999' },
  { icon: Mail, value: 'contacto@tyctechnology.com' },
  { icon: MapPin, value: 'Lima, Peru' },
]

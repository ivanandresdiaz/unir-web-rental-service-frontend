import { Link } from 'react-router-dom'
import {
  Car,
  ClipboardList,
  Settings,
  ArrowRight,
  CheckCircle,
  GraduationCap,
  BookOpen,
  Users,
  UserRound,
} from 'lucide-react'

const features = [
  {
    icon: <Car className="h-6 w-6 text-primary" />,
    title: 'Catálogo de Vehículos',
    description: 'Explora nuestra flota disponible con filtros por marca, modelo y estado.',
  },
  {
    icon: <ClipboardList className="h-6 w-6 text-primary" />,
    title: 'Alquiler en Línea',
    description: 'Reserva tu vehículo con fechas personalizadas y precio estimado al instante.',
  },
  {
    icon: <Settings className="h-6 w-6 text-primary" />,
    title: 'Panel Admin',
    description: 'Gestión completa: crea, edita y elimina vehículos desde un panel centralizado.',
  },
]

const benefits = [
  'Sin papeleos — proceso 100% digital',
  'Precios transparentes por día',
  'Disponibilidad en tiempo real',
  'Cancelación simple desde el portal',
]

const authors = ['Iván Andrés Díaz', 'Iván Andrés Tapia Berdugo']

function getInitials(name: string) {
  return name
    .split(' ')
    .filter((w) => w.length > 2 && !['de', 'del', 'la'].includes(w.toLowerCase()))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
}

export function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="text-center space-y-6 py-12">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
          <Car className="h-4 w-4" />
          Sistema de gestión de alquiler de vehículos
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
          Alquila tu vehículo ideal
          <br />
          <span className="text-primary">de forma rápida y simple</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Plataforma integrada con microservicios para gestión de flota, alquileres y operaciones en
          tiempo real.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/vehiculos"
            className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90 transition-colors shadow-sm"
          >
            Ver vehículos
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/alquileres"
            className="flex items-center gap-2 rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-accent transition-colors"
          >
            Consultar alquiler
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-xl border border-border bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              {f.icon}
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground">{f.description}</p>
          </div>
        ))}
      </section>

      {/* Benefits */}
      <section className="rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 p-8 sm:p-12">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">¿Por qué elegirnos?</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-2 text-sm text-gray-700">
                <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                {b}
              </li>
            ))}
          </ul>
          <Link
            to="/vehiculos"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
          >
            Explorar flota
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Portada académica — UNIR */}
      <section
        aria-labelledby="academic-cover-heading"
        className="relative overflow-hidden rounded-2xl border border-border bg-white shadow-sm"
      >
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(var(--primary)/0.08),_transparent_55%)]"
          aria-hidden
        />
        <div
          className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/5"
          aria-hidden
        />
        <div
          className="absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-primary/5"
          aria-hidden
        />

        <div className="relative border-b border-border/80 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 px-6 py-5 sm:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary text-lg font-bold tracking-tight text-white shadow-md">
                UNIR
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Universidad Internacional de La Rioja
                </p>
                <p className="mt-0.5 text-sm font-medium text-gray-800">
                  Escuela Superior de Ingeniería y Tecnología
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary sm:self-center">
              <BookOpen className="h-3.5 w-3.5" />
              COLINSO · PER 14633
            </div>
          </div>
        </div>

        <div className="relative space-y-8 px-6 py-10 sm:px-10 sm:py-12">
          <div className="mx-auto max-w-3xl text-center space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
              <GraduationCap className="h-3.5 w-3.5 text-primary" />
              Actividad 2
            </div>
            <h2
              id="academic-cover-heading"
              className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug"
            >
              Desarrollo del Front-End para el Sistema de Gestión de Alquiler de Vehículos
            </h2>
            <p className="text-sm text-muted-foreground">
              Desarrollo de aplicaciones web (COLINSO)
            </p>
          </div>

          <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-gray-50/80 p-5 space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                <Users className="h-4 w-4 text-primary" />
                Presentado por
              </div>
              <ul className="space-y-2">
                {authors.map((name) => (
                  <li
                    key={name}
                    className="flex items-center gap-2 rounded-lg border border-border/60 bg-white px-3 py-2.5 text-sm text-gray-700"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      {getInitials(name)}
                    </span>
                    {name}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-primary/25 bg-gradient-to-br from-primary/5 to-primary/10 p-5 space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                <UserRound className="h-4 w-4 text-primary" />
                Profesor
              </div>
              <p className="rounded-lg border border-primary/20 bg-white px-4 py-3 text-sm font-medium text-gray-800 tracking-wide">
                Ernesto Solano Hernandez
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Proyecto académico integrado con arquitectura de microservicios para la gestión
                integral de flota y alquileres.
              </p>
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground">
            Escuela Superior de Ingeniería y Tecnología · UNIR · {new Date().getFullYear()}
          </p>
        </div>
      </section>
    </div>
  )
}

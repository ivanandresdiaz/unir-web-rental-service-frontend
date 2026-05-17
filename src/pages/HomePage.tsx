import { Link } from 'react-router-dom'
import { Car, ClipboardList, Settings, ArrowRight, CheckCircle } from 'lucide-react'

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
    </div>
  )
}

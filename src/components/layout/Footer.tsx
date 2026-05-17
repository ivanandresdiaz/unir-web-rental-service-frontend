import { Car } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-border bg-white mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <Car className="h-4 w-4 text-primary" />
          <span className="font-medium text-primary">RentaCar</span>
          <span>— Sistema de gestión de alquiler de vehículos</span>
        </div>
        <p className="text-xs text-muted-foreground">
          UNIR · Desarrollo de Aplicaciones Web · Actividad 2
        </p>
      </div>
    </footer>
  )
}

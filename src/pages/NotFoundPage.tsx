import { Link } from 'react-router-dom'
import { Home, AlertTriangle } from 'lucide-react'

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center space-y-6">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-yellow-50 border border-yellow-200">
        <AlertTriangle className="h-10 w-10 text-yellow-500" />
      </div>
      <div>
        <h1 className="text-6xl font-bold text-gray-900">404</h1>
        <p className="mt-2 text-lg text-muted-foreground">Página no encontrada</p>
      </div>
      <p className="text-sm text-muted-foreground max-w-xs">
        La ruta que intentas acceder no existe en este sistema.
      </p>
      <Link
        to="/"
        className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
      >
        <Home className="h-4 w-4" />
        Volver al inicio
      </Link>
    </div>
  )
}

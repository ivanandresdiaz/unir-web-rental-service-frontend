import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'sonner'
import { Layout } from '@/components/layout/Layout'
import { HomePage } from '@/pages/HomePage'
import { VehiclesPage } from '@/pages/VehiclesPage'
import { VehicleDetailPage } from '@/pages/VehicleDetailPage'
import { AdminPage } from '@/pages/AdminPage'
import { RentalsPage } from '@/pages/RentalsPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

function App() {
  return (
    <BrowserRouter>
      <Toaster richColors position="top-right" />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="vehiculos" element={<VehiclesPage />} />
          <Route path="vehiculos/:id" element={<VehicleDetailPage />} />
          <Route path="admin" element={<AdminPage />} />
          <Route path="alquileres" element={<RentalsPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

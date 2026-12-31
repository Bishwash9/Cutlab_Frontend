import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/loginpage'
import DashboardPage from './pages/dashboard'
import { DashboardLayout } from './components/dashboardlayout'
import { PublicRoute } from './guard/publicroute'
import { RouteGuard } from './guard/routeguard'

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicRoute/>} >
            <Route path="/" element={<LoginPage />} />
          </Route>
          <Route element={<RouteGuard/>} >
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>

    </>
  )
}

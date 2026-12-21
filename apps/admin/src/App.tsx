import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/loginpage'
import DashboardPage from './pages/dashboard'

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

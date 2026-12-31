import { useAuth } from '../context/auth'

export default function DashboardPage() {
  const { user } = useAuth()
  const firstName = user?.fullName?.trim().split(/\s+/)[0] || user?.username

  return (
    <section aria-labelledby="welcome-heading">
      <div className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 id="welcome-heading" className="text-xl font-semibold tracking-tight text-slate-900">
          {firstName ? `Welcome back, ${firstName}.` : 'Welcome back.'}
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
          Use the sidebar to manage your shop’s customers, appointments, products, and orders.
        </p>
      </div>
    </section>
  )
}

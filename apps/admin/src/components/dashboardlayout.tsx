import { useEffect, useId, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './sidebar'
import DashboardHeader from './dashboardheader'
import Notifications from './notifications'

export function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const sidebarId = useId()

 function openSidebar() {
    setIsSidebarOpen(true)
  }

  function closeSidebar() {
    setIsSidebarOpen(false)
  }

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)')
    const closeOnDesktop = () => {
      if (desktop.matches) setIsSidebarOpen(false)
    }

    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <div className="relative flex h-dvh overflow-hidden bg-slate-50">
      <div className="relative z-40 hidden shrink-0 md:block">
        <Sidebar />
      </div>

      {isSidebarOpen && (
        <div
          id={sidebarId}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="fixed inset-0 z-50 flex md:hidden"
        >
          
          <div
            className="fixed inset-0 bg-slate-950/50"
            onClick={closeSidebar}
            aria-hidden="true"
          />

          <div className="relative z-10 h-dvh w-fit">
            <Sidebar onClose={closeSidebar} />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <DashboardHeader
          onOpenSidebar={openSidebar}
          isSidebarOpen={isSidebarOpen}
          sidebarId={sidebarId}
        />
        <Notifications />
        <main className="min-h-0 flex-1 overflow-auto scroll-smooth px-5 py-5 sm:px-8 sm:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

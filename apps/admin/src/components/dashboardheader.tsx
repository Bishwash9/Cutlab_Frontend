import { useEffect, useRef, useState } from 'react'
import { LogOut, Menu, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/auth'
import Notifications from './notifications'

type DashboardHeaderProps = {
  onOpenSidebar?: () => void
  isSidebarOpen?: boolean
  sidebarId?: string
}

export default function DashboardHeader({
  onOpenSidebar,
  isSidebarOpen = false,
  sidebarId,
}: DashboardHeaderProps) {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [logoutError, setLogoutError] = useState<string | null>(null)
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current?.contains(event.target as Node)) {
        setIsProfileOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  async function handleLogout() {
    if (isLoggingOut) return
    setIsLoggingOut(true)
    setLogoutError(null)

    try {
      await logout()
      navigate('/', { replace: true })
    } catch (error) {
      setLogoutError(error instanceof Error ? error.message : 'Unable to log out. Please try again.')
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <header className="sticky top-0 z-30 flex h-20 shrink-0 items-center border-b border-slate-200 bg-white px-5 sm:px-8">
      {onOpenSidebar && (
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open navigation"
          aria-haspopup="dialog"
          aria-controls={sidebarId}
          aria-expanded={isSidebarOpen}
          className="flex size-10 cursor-pointer items-center justify-center rounded-xl text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 md:hidden"
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      )}

      <div className="ml-auto flex items-center gap-3 sm:gap-4">
        <Notifications />

        <div
          ref={profileRef}
          className="relative"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setIsProfileOpen(false)
              profileRef.current?.querySelector('button')?.focus()
            }
          }}
        >
          <button
            type="button"
            onClick={() => setIsProfileOpen((current) => !current)}
            aria-label="Account"
            aria-expanded={isProfileOpen}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border-2 border-indigo-200 bg-indigo-100 text-indigo-600 transition hover:border-indigo-400 hover:bg-indigo-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            <UserRound size={20} aria-hidden="true" />
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 top-full z-40 mt-3 w-48 rounded-xl border border-slate-200 bg-white py-1.5 shadow-xl">
              <div className="mb-1 border-b border-slate-100 px-3 py-2">
                <p className="text-[10px] font-bold tracking-wide text-slate-400 uppercase">Account</p>
              </div>
              <Link
                to="/profile"
                onClick={() => setIsProfileOpen(false)}
                className="flex min-h-11 items-center gap-2 px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-600"
              >
                <UserRound size={15} aria-hidden="true" />
                <span>Profile</span>
              </Link>
              <button
                type="button"
                onClick={() => void handleLogout()}
                disabled={isLoggingOut}
                className="flex min-h-11 w-full cursor-pointer items-center gap-2 px-3 py-2 text-sm text-slate-600 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-wait disabled:opacity-60"
              >
                <LogOut size={15} aria-hidden="true" />
                <span>{isLoggingOut ? 'Signing out...' : 'Logout'}</span>
              </button>
              {logoutError && <p role="alert" className="px-3 py-2 text-xs text-red-600">{logoutError}</p>}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

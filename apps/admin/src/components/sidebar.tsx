import { useId, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, LoaderCircle, X } from 'lucide-react'
import { useAuth } from '../context/auth'
import { Icons, SidebarItems } from './sidebaritems'

export function Sidebar({ onClose }: { onClose?: () => void }) {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const navigationId = useId()
  const [collapsed, setCollapsed] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [logoutError, setLogoutError] = useState<string | null>(null)
  const isCollapsed = collapsed && !onClose

  async function handleLogout() {
    if (isLoggingOut || !window.confirm('Are you sure you want to log out?')) return

    setIsLoggingOut(true)
    setLogoutError(null)

    try {
      await logout()
      onClose?.()
      navigate('/', { replace: true })
    } catch (error) {
      setLogoutError(
        error instanceof Error ? error.message : 'Unable to log out. Please try again.'
      )
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <aside
      aria-label={onClose ? 'Mobile sidebar' : 'Sidebar'}
      data-sidebar-state={isCollapsed ? 'collapsed' : 'expanded'}
      className={`relative flex h-dvh shrink-0 flex-col border-r border-white/10 bg-indigo-950 text-indigo-100 transition-[width] duration-200 ease-in-out motion-reduce:transition-none ${isCollapsed ? 'w-20' : 'w-64'}`}
    >
      {onClose ? (
        <div className="flex justify-end px-3 pt-3">
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close navigation"
            className="flex size-9 cursor-pointer items-center justify-center rounded-lg transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-indigo-300"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setCollapsed((current) => !current)}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!isCollapsed}
          aria-controls={navigationId}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="absolute top-7 -right-3.5 z-10 flex size-7 cursor-pointer items-center justify-center rounded-full border border-indigo-700 bg-indigo-900 text-indigo-100 shadow-sm transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-indigo-300"
        >
          {isCollapsed ? (
            <ChevronRight size={16} aria-hidden="true" />
          ) : (
            <ChevronLeft size={16} aria-hidden="true" />
          )}
        </button>
      )}

      <nav
        id={navigationId}
        aria-label="Main navigation"
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-5"
      >
        <ul className="space-y-1.5">
          {SidebarItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/dashboard'}
                onClick={() => onClose?.()}
                title={isCollapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `flex min-h-11 items-center rounded-xl text-[13px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-inset ${isCollapsed ? 'justify-center px-2' : 'gap-3 px-3'} ${isActive ? 'bg-indigo-600 text-white' : 'text-indigo-100/80 hover:bg-white/7 hover:text-white'}`
                }
              >
                <span className="flex size-6 shrink-0 items-center justify-center">
                  {item.icon}
                </span>
                <span className={isCollapsed ? 'sr-only' : 'truncate'}>
                  {item.label}
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="shrink-0 px-3 pb-5">
        <button
          type="button"
          onClick={() => void handleLogout()}
          disabled={isLoggingOut}
          aria-label={isLoggingOut ? 'Signing out' : 'Logout'}
          title={isCollapsed ? 'Logout' : undefined}
          className={`flex min-h-11 w-full cursor-pointer items-center rounded-xl text-[13px] font-medium text-rose-300 outline-none transition hover:bg-rose-500/10 hover:text-rose-200 focus-visible:ring-2 focus-visible:ring-rose-300 focus-visible:ring-inset disabled:cursor-wait disabled:opacity-60 ${isCollapsed ? 'justify-center px-2' : 'gap-3 px-3'}`}
        >
          {isLoggingOut ? (
            <LoaderCircle className="size-6 shrink-0 animate-spin motion-reduce:animate-none" aria-hidden="true" />
          ) : (
            Icons.logout
          )}
          <span className={isCollapsed ? 'sr-only' : 'truncate'}>
            {isLoggingOut ? 'Signing out...' : 'Logout'}
          </span>
        </button>

        {logoutError && (
          <p role="alert" className="mt-2 px-2 text-xs leading-relaxed text-rose-200">
            {isCollapsed ? 'Sign-out failed.' : logoutError}
          </p>
        )}
      </div>
    </aside>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Bell, Inbox } from 'lucide-react'

export default function Notifications() {
  const [isOpen, setIsOpen] = useState(false)
  const notificationRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationRef.current && !notificationRef.current?.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div
      ref={notificationRef}
      className="relative"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setIsOpen(false)
          notificationRef.current?.querySelector('button')?.focus()
        }
      }}
    >
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label="Notifications"
        aria-expanded={isOpen}
        className="flex size-11 cursor-pointer items-center justify-center rounded-full text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        <Bell size={24} strokeWidth={1.5} aria-hidden="true" />
      </button>

      {isOpen && (
        <section
          aria-label="Notifications"
          className="absolute -right-13 top-full z-40 mt-3 w-[min(24rem,calc(100vw-2.5rem))] overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl sm:-right-14"
        >
          <div className="border-b border-slate-100 bg-slate-50/50 px-5 py-4">
            <h2 className="text-base font-semibold text-slate-800">Notifications</h2>
          </div>
          <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
            <Inbox size={36} strokeWidth={1.5} className="text-slate-300" aria-hidden="true" />
            <p className="text-sm text-slate-500">No notifications to display.</p>
          </div>
        </section>
      )}
    </div>
  )
}

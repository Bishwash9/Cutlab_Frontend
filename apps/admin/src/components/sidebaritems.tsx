import type { ReactNode } from 'react'
import {
  Banknote,
  CalendarDays,
  ChartColumnIncreasing,
  LayoutDashboard,
  LogOut,
  Package,
  Scissors,
  ShoppingBag,
  Star,
  UserRoundCog,
  Users,
} from 'lucide-react'

const iconProps = {
  className: 'size-6 shrink-0',
  size: 24,
  strokeWidth: 2,
  'aria-hidden': true,
  focusable: false,
} as const

export const Icons = {
  dashboard: <LayoutDashboard {...iconProps} />,
  users: <Users {...iconProps} />,
  products: <Package {...iconProps} />,
  orders: <ShoppingBag {...iconProps} />,
  services: <Scissors {...iconProps} />,
  appointments: <CalendarDays {...iconProps} />,
  staff: <UserRoundCog {...iconProps} />,
  payments: <Banknote {...iconProps} />,
  reviews: <Star {...iconProps} />,
  reports: <ChartColumnIncreasing {...iconProps} />,
  logout: <LogOut {...iconProps} />,
}

export type SidebarItem = {
  label: string
  icon: ReactNode
  path: string
}


export const SidebarItems: SidebarItem[] = [
  { label: 'Dashboard', icon: Icons.dashboard, path: '/dashboard' },
  { label: 'Users', icon: Icons.users, path: '/users' },
  { label: 'Products', icon: Icons.products, path: '/products' },
  { label: 'Orders', icon: Icons.orders, path: '/orders' },
  { label: 'Services', icon: Icons.services, path: '/services' },
  { label: 'Appointments', icon: Icons.appointments, path: '/appointments' },
  { label: 'Staff', icon: Icons.staff, path: '/staff' },
  { label: 'Payments', icon: Icons.payments, path: '/payments' },
  { label: 'Reviews', icon: Icons.reviews, path: '/reviews' },
  { label: 'Sales and Reports', icon: Icons.reports, path: '/reports' },
]

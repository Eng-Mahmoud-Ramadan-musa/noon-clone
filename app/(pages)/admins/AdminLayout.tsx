'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Users,
  Package,
  LayoutGrid,
  ShoppingCart,
  Mail,
  Settings
} from 'lucide-react'

const sidebarItems = [
  { label: 'Users', icon: <Users className="w-5 h-5" />, href: '/admin/users' },
  { label: 'Products', icon: <Package className="w-5 h-5" />, href: '/admin/products' },
  { label: 'Categories', icon: <LayoutGrid className="w-5 h-5" />, href: '/admin/categories' },
  { label: 'Orders', icon: <ShoppingCart className="w-5 h-5" />, href: '/admin/orders' },
  { label: 'Emails', icon: <Mail className="w-5 h-5" />, href: '/admin/emails' },
  { label: 'Settings', icon: <Settings className="w-5 h-5" />, href: '/admin/settings' },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-content bg-white shadow-md px-4 py-6">
        <h2 className="text-lg font-bold mb-6 w-20 sm:w-full">Admin Dashboard</h2>
        <nav className="space-y-2">
          {sidebarItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 hover:border hover:border-gray-300 duration-200 ease-linear py-2 rounded-md transition ${
                pathname === item.href
                  ? 'bg-blue-100 text-blue-600 font-medium'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {item.icon}
              <span className='hidden sm:inline-block'>
                {item.label}
              </span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  )
}

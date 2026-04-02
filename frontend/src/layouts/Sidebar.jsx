import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Receipt, PieChart, Settings, X } from 'lucide-react'
import { cn } from '@/utils/cn'

const navItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Transactions', path: '/transactions', icon: Receipt },
  { name: 'Insights', path: '/insights', icon: PieChart },
  { name: 'Settings', path: '/settings', icon: Settings },
]

export function Sidebar({ mobileOpen, setMobileOpen }) {
  const location = useLocation()

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-background/80 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 border-r border-border bg-bg-surface transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:flex lg:flex-col",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 shrink-0 items-center px-6 border-b border-border">
          <div className="flex items-center gap-2 font-bold text-lg text-text-primary">
            <div className="h-8 w-8 rounded-lg bg-accent-primary flex items-center justify-center">
              <span className="text-white">F</span>
            </div>
            FiDash
          </div>
          <button 
            onClick={() => setMobileOpen(false)}
            className="ml-auto lg:hidden text-text-secondary hover:text-text-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-4 py-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors",
                  isActive
                    ? "bg-accent-primary-subtle text-accent-primary"
                    : "text-text-secondary hover:bg-bg-surface-hover hover:text-text-primary"
                )}
              >
                <item.icon
                  className={cn(
                    "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
                    isActive ? "text-accent-primary" : "text-text-muted group-hover:text-text-primary"
                  )}
                />
                {item.name}
              </Link>
            )
          })}
        </nav>
      </aside>
    </>
  )
}

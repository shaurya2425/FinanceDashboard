import React from 'react'
import { Menu, Moon, Sun } from 'lucide-react'
import { useThemeStore } from '@/store/useThemeStore'
import { useTransactionStore } from '@/store/useTransactionStore'
import { useAuthStore } from '@/store/useAuthStore'
import { Button } from '@/components/ui/button'
import { exportToCSV } from '@/utils/exportData'
import { Shield, User as UserIcon } from 'lucide-react'

export function Topbar({ setMobileOpen }) {
  const { theme, setTheme } = useThemeStore()
  const { transactions } = useTransactionStore()
  const { role, setRole } = useAuthStore()

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-x-4 border-b border-border bg-bg-surface px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      <button
        type="button"
        className="-m-2.5 p-2.5 text-text-secondary lg:hidden"
        onClick={() => setMobileOpen(true)}
      >
        <span className="sr-only">Open sidebar</span>
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Separator for mobile */}
      <div className="h-6 w-px bg-border lg:hidden" aria-hidden="true" />

      <div className="flex flex-1 items-center justify-end gap-x-4 self-stretch lg:gap-x-6">
        <div className="flex items-center gap-4">
          
          {/* Role Switcher (Simulation for Evaluation) */}
          <div className="flex items-center gap-2 bg-bg-primary border border-border rounded-lg px-2 py-1">
            {role === 'admin' ? <Shield className="h-4 w-4 text-accent-primary" /> : <UserIcon className="h-4 w-4 text-text-muted" />}
            <select 
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer"
            >
              <option value="admin">Admin (Edit)</option>
              <option value="viewer">Viewer (Read)</option>
            </select>
          </div>

          <div className="h-6 w-px bg-border hidden sm:block" />
          
          {/* Theme Toggle */}
          <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full h-9 w-9">
            {theme === 'dark' ? (
              <Sun className="h-5 w-5 text-text-secondary hover:text-text-primary" />
            ) : (
              <Moon className="h-5 w-5 text-text-secondary hover:text-text-primary" />
            )}
          </Button>

          {/* Export Button */}
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => exportToCSV(transactions)}
            className="hidden sm:flex text-text-secondary hover:text-text-primary"
            title="Export Excel Report"
          >
            Export Report
          </Button>

          {/* Default User Avatar avatar */}
          <div className="flex items-center gap-x-2 lg:ml-2">
            <img
              className="h-8 w-8 rounded-full bg-border"
              src="https://ui-avatars.com/api/?name=User&background=0E7490&color=fff"
              alt="User profile"
            />
          </div>
        </div>
      </div>
    </header>
  )
}

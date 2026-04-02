import React, { useEffect } from 'react'
import { useThemeStore } from '@/store/useThemeStore'

export function ThemeProvider({ children }) {
  const { theme } = useThemeStore()

  useEffect(() => {
    const root = window.document.documentElement

    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      root.setAttribute('data-theme', systemTheme)
      return
    }

    root.setAttribute('data-theme', theme)
  }, [theme])

  return <>{children}</>
}

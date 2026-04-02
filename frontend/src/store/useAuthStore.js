import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: {
        name: 'John Doe',
        email: 'john@example.com',
        avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=0E7490&color=fff'
      },
      role: 'admin', // roles: 'admin' | 'viewer'
      
      setRole: (role) => set({ role }),
      
      isAdmin: () => get().role === 'admin'
    }),
    {
      name: 'finance-auth-storage'
    }
  )
)

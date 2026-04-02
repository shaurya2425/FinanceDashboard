import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const DEFAULT_CATEGORIES = [
  { id: '1', name: 'Food & Dining', emoji: '🍔', type: 'expense' },
  { id: '2', name: 'Transport', emoji: '🚗', type: 'expense' },
  { id: '3', name: 'Shopping', emoji: '🛍️', type: 'expense' },
  { id: '4', name: 'Bills & Utilities', emoji: '💡', type: 'expense' },
  { id: '5', name: 'Entertainment', emoji: '🍿', type: 'expense' },
  { id: '6', name: 'Healthcare', emoji: '💊', type: 'expense' },
  { id: '7', name: 'Education', emoji: '📚', type: 'expense' },
  { id: '8', name: 'Salary', emoji: '💰', type: 'income' },
  { id: '9', name: 'Freelance', emoji: '💻', type: 'income' },
  { id: '10', name: 'Other', emoji: '✨', type: 'expense' }
]

export const useSettingsStore = create(
  persist(
    (set) => ({
      currency: 'INR', // USD, EUR, INR, GBP
      categories: DEFAULT_CATEGORIES,

      setCurrency: (currency) => set({ currency }),
      
      addCategory: (category) => set((state) => ({
        categories: [...state.categories, { ...category, id: `cat-${Date.now()}` }]
      })),
      
      updateCategory: (id, data) => set((state) => ({
        categories: state.categories.map(c => c.id === id ? { ...c, ...data } : c)
      })),
      
      deleteCategory: (id) => set((state) => ({
        categories: state.categories.filter(c => c.id !== id)
      })),
    }),
    {
      name: 'finance-settings-v2'
    }
  )
)

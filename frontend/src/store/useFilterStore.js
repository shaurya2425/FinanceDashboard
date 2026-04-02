import { create } from 'zustand'

export const useFilterStore = create((set) => ({
  searchQuery: '',
  categoryFilter: [],
  typeFilter: 'all', // 'all', 'income', 'expense'
  dateRange: 'all', // '7d', '30d', '90d', 'all'
  sortBy: 'date', // 'date', 'amount', 'category'
  sortDirection: 'desc', // 'asc', 'desc'

  setSearchQuery: (query) => set({ searchQuery: query }),
  setCategoryFilter: (categories) => set({ categoryFilter: categories }),
  setTypeFilter: (type) => set({ typeFilter: type }),
  setDateRange: (range) => set({ dateRange: range }),
  setSort: (by, direction) => set({ sortBy: by, sortDirection: direction }),
  
  resetFilters: () => set({
    searchQuery: '',
    categoryFilter: [],
    typeFilter: 'all',
    dateRange: 'all',
  })
}))

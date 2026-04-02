import { useMemo } from 'react'
import { useTransactionStore } from '@/store/useTransactionStore'
import { useFilterStore } from '@/store/useFilterStore'
import { subDays, isAfter } from 'date-fns'

export function useTransactionsList() {
  const { transactions, deleteTransaction } = useTransactionStore()
  const { 
    searchQuery, categoryFilter, typeFilter, dateRange, sortBy, sortDirection 
  } = useFilterStore()

  const filteredAndSorted = useMemo(() => {
    let result = [...transactions]

    // 1. Full text search
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(tx => 
        tx.description.toLowerCase().includes(q) || 
        tx.category.toLowerCase().includes(q)
      )
    }

    // 2. Type filter
    if (typeFilter !== 'all') {
      result = result.filter(tx => tx.type === typeFilter)
    }

    // 3. Category filter
    if (categoryFilter.length > 0) {
      result = result.filter(tx => categoryFilter.includes(tx.category))
    }

    // 4. Date range filter
    if (dateRange !== 'all') {
      const now = new Date()
      let cutoff = null
      if (dateRange === '7d') cutoff = subDays(now, 7)
      if (dateRange === '30d') cutoff = subDays(now, 30)
      if (dateRange === '90d') cutoff = subDays(now, 90)

      if (cutoff) {
        result = result.filter(tx => isAfter(new Date(tx.date), cutoff))
      }
    }

    // 5. Sorting
    result.sort((a, b) => {
      let valA, valB
      
      switch (sortBy) {
        case 'date':
          valA = new Date(a.date).getTime()
          valB = new Date(b.date).getTime()
          break
        case 'amount':
          valA = a.amount
          valB = b.amount
          break
        case 'category':
          valA = a.category.toLowerCase()
          valB = b.category.toLowerCase()
          break
        default:
          valA = new Date(a.date).getTime()
          valB = new Date(b.date).getTime()
      }

      if (valA < valB) return sortDirection === 'asc' ? -1 : 1
      if (valA > valB) return sortDirection === 'asc' ? 1 : -1
      return 0
    })

    return result
  }, [transactions, searchQuery, categoryFilter, typeFilter, dateRange, sortBy, sortDirection])

  return { transactions: filteredAndSorted, allTransactions: transactions, deleteTransaction }
}

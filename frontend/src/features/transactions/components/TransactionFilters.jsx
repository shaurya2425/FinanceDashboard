import React from 'react'
import { useFilterStore } from '@/store/useFilterStore'
import { SearchInput } from '@/components/ui/input'
import { X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export function TransactionFilters() {
  const { 
    searchQuery, setSearchQuery, 
    typeFilter, setTypeFilter, 
    dateRange, setDateRange,
    sortBy, sortDirection, setSort,
    resetFilters
  } = useFilterStore()

  const hasActiveFilters = searchQuery !== '' || typeFilter !== 'all' || dateRange !== 'all' || sortBy !== 'date'

  return (
    <div className="space-y-4 mb-6 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <SearchInput 
            placeholder="Search descriptions or categories..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div>
          <select 
            className="w-full flex h-10 rounded-md border border-border bg-bg-surface px-3 py-2 text-sm text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expenses</option>
          </select>
        </div>

        <div>
          <select 
            className="w-full flex h-10 rounded-md border border-border bg-bg-surface px-3 py-2 text-sm text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="all">All Time</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {hasActiveFilters && (
            <button 
              onClick={resetFilters}
              className="text-sm text-text-muted hover:text-text-primary flex items-center transition-colors"
            >
              <X className="h-3 w-3 mr-1" /> Clear all filters
            </button>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-sm text-text-secondary">Sort by:</span>
          <select 
            className="flex h-8 rounded border border-border bg-bg-surface px-2 py-1 text-sm text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            value={`${sortBy}-${sortDirection}`}
            onChange={(e) => {
              const [newSortBy, newDir] = e.target.value.split('-')
              setSort(newSortBy, newDir)
            }}
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Amount (High to Low)</option>
            <option value="amount-asc">Amount (Low to High)</option>
            <option value="category-asc">Category (A-Z)</option>
          </select>
        </div>
      </div>
    </div>
  )
}

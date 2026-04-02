import React, { useEffect } from 'react'
import { SummaryCards } from './components/SummaryCards'
import { BalanceTrendChart } from './components/BalanceTrendChart'
import { SpendingBreakdown } from './components/SpendingBreakdown'
import { RecentTransactions } from './components/RecentTransactions'
import { FinancialInsights } from './components/FinancialInsights'
import { useDashboardData } from './hooks/useDashboardData'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TransactionForm } from '@/features/transactions/components/TransactionForm'
import { toast } from 'sonner'
import { useTransactionStore } from '@/store/useTransactionStore'
import { useAuthStore } from '@/store/useAuthStore'
import { useState } from 'react'

export function Dashboard() {
  const { stats, balanceTrend, spendingByCategory, initTransactions } = useDashboardData()
  const { transactions, deleteTransaction } = useTransactionStore()
  const { role } = useAuthStore()
  
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState(null)
  
  const isAdmin = role === 'admin'

  useEffect(() => {
    initTransactions()
  }, [initTransactions])

  const handleEdit = (tx) => {
    setEditingTransaction(tx)
    setIsFormOpen(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id)
      toast.success('Transaction deleted')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-text-primary">Overview</h2>
          <p className="text-text-secondary">Here's what's happening with your finances today.</p>
        </div>
        {isAdmin && (
          <Button 
            onClick={() => {
              setEditingTransaction(null)
              setIsFormOpen(true)
            }}
            className="bg-accent-primary hover:bg-accent-primary/90 text-white"
          >
            <Plus className="mr-2 h-4 w-4" /> Add Transaction
          </Button>
        )}
      </div>

      <SummaryCards stats={stats} />
      
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        <BalanceTrendChart data={balanceTrend} />
        <SpendingBreakdown data={spendingByCategory} />
        <FinancialInsights transactions={transactions} stats={stats} />
      </div>

      <RecentTransactions 
        transactions={transactions} 
        onEdit={handleEdit} 
        onDelete={handleDelete} 
      />

      <TransactionForm 
        open={isFormOpen} 
        onOpenChange={setIsFormOpen}
        transactionToEdit={editingTransaction}
        onClose={() => {
          setIsFormOpen(false)
          setEditingTransaction(null)
        }}
      />
    </div>
  )
}

import React, { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { useTransactionsList } from './hooks/useTransactionsList'
import { TransactionTable } from './components/TransactionTable'
import { TransactionFilters } from './components/TransactionFilters'
import { TransactionForm } from './components/TransactionForm'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { useTransactionStore } from '@/store/useTransactionStore'
import { useAuthStore } from '@/store/useAuthStore'

export function Transactions() {
  const { transactions, deleteTransaction } = useTransactionsList()
  const { initTransactions } = useTransactionStore()
  const { role } = useAuthStore()
  const isAdmin = role === 'admin'
  
  const [formOpen, setFormOpen] = useState(false)
  const [editingTx, setEditingTx] = useState(null)

  useEffect(() => {
    initTransactions()
  }, [initTransactions])

  const handleEdit = (tx) => {
    setEditingTx(tx)
    setFormOpen(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id)
      toast.success('Transaction deleted')
    }
  }

  const handleCloseForm = () => {
    setFormOpen(false)
    // Small delay to allow dialog slide-out transition to finish before clearing state
    setTimeout(() => setEditingTx(null), 200)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-text-primary">Transactions</h2>
          <p className="text-text-secondary">Manage and track all your financial logs here.</p>
        </div>
        
        {isAdmin && (
          <Button 
            onClick={() => {
              setEditingTx(null)
              setFormOpen(true)
            }}
            className="bg-accent-primary hover:bg-accent-primary/90 text-white shadow-sm"
          >
            <Plus className="mr-2 h-4 w-4" /> Add Transaction
          </Button>
        )}
      </div>

      <TransactionFilters />
      
      <TransactionTable 
        transactions={transactions} 
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <TransactionForm 
        open={formOpen} 
        onOpenChange={(op) => !op && handleCloseForm()} 
        transactionToEdit={editingTx}
        onClose={handleCloseForm}
      />
    </div>
  )
}

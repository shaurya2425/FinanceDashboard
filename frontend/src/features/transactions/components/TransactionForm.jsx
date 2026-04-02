import React, { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useTransactionStore } from '@/store/useTransactionStore'
import { useSettingsStore } from '@/store/useSettingsStore'
import { toast } from 'sonner'
import { format } from 'date-fns'

export function TransactionForm({ open, onOpenChange, transactionToEdit, onClose }) {
  const { addTransaction, editTransaction } = useTransactionStore()
  const { categories } = useSettingsStore()
  
  const isEditing = !!transactionToEdit

  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'Other',
    type: 'expense',
    date: format(new Date(), 'yyyy-MM-dd')
  })

  useEffect(() => {
    if (transactionToEdit) {
      setFormData({
        description: transactionToEdit.description,
        amount: transactionToEdit.amount,
        category: transactionToEdit.category,
        type: transactionToEdit.type,
        date: format(new Date(transactionToEdit.date), 'yyyy-MM-dd')
      })
    } else {
      setFormData({
        description: '',
        amount: '',
        category: 'Other',
        type: 'expense',
        date: format(new Date(), 'yyyy-MM-dd')
      })
    }
  }, [transactionToEdit, open])

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.description || !formData.amount) {
      toast.error('Please fill required fields.')
      return
    }

    const payload = {
      ...formData,
      amount: parseFloat(formData.amount),
      date: new Date(formData.date).toISOString()
    }

    if (isEditing) {
      editTransaction(transactionToEdit.id, payload)
      toast.success('Transaction updated')
    } else {
      addTransaction(payload)
      toast.success('Transaction added')
    }
    
    onClose()
  }

  // Effect to automatically select first valid category if type changes and current isn't valid
  useEffect(() => {
    const validCats = categories.filter(c => c.type === formData.type)
    if (!validCats.some(c => c.name === formData.category)) {
      if (validCats.length > 0) {
        setFormData(prev => ({ ...prev, category: validCats[0].name }))
      }
    }
  }, [formData.type, categories])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Transaction' : 'Add Transaction'}</DialogTitle>
          <DialogDescription className="sr-only">
             Add or edit your personal transaction records here.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-secondary">Type</label>
              <select 
                className="w-full flex h-10 rounded-md border border-border bg-bg-surface px-3 py-2 text-sm text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value})}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-secondary">Date</label>
              <Input 
                type="date" 
                value={formData.date}
                onChange={e => setFormData({...formData, date: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-text-secondary">Description</label>
            <Input 
              placeholder="e.g. Starbucks" 
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-secondary">Amount</label>
              <Input 
                type="number" 
                step="0.01" 
                min="0"
                placeholder="4.50" 
                value={formData.amount}
                onChange={e => setFormData({...formData, amount: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-secondary">Category</label>
              <select 
                className="w-full flex h-10 rounded-md border border-border bg-bg-surface px-3 py-2 text-sm text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value})}
              >
                {categories.filter(c => c.type === formData.type).map(c => (
                  <option key={c.id} value={c.name}>{c.emoji} {c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">{isEditing ? 'Save Changes' : 'Add Transaction'}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

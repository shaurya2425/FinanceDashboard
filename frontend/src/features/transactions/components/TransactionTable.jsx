import React from 'react'
import { format } from 'date-fns'
import { ArrowDownRight, ArrowUpRight, FileEdit, Trash2 } from 'lucide-react'
import { useAuthStore } from '@/store/useAuthStore'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatCurrency } from '@/utils/formatCurrency'
import { useSettingsStore } from '@/store/useSettingsStore'

export function TransactionTable({ transactions, onEdit, onDelete }) {
  const { currency } = useSettingsStore()
  const { role } = useAuthStore()
  const isAdmin = role === 'admin'
  if (transactions.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-border bg-bg-surface/50 text-text-muted">
        No transactions match your criteria.
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-border bg-bg-surface overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-text-secondary">
          <thead className="bg-bg-primary text-xs uppercase text-text-muted border-b border-border">
            <tr>
              <th scope="col" className="px-6 py-4">Date</th>
              <th scope="col" className="px-6 py-4">Description</th>
              <th scope="col" className="px-6 py-4">Category</th>
              <th scope="col" className="px-6 py-4 text-right">Amount</th>
              <th scope="col" className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-bg-surface-hover transition-colors">
                <td className="whitespace-nowrap px-6 py-4 font-medium text-text-primary">
                  {format(new Date(tx.date), 'MMM dd, yyyy')}
                </td>
                <td className="px-6 py-4 text-text-primary">
                  {tx.description}
                </td>
                <td className="px-6 py-4">
                  <Badge variant="outline" className="font-normal border-border bg-bg-primary">
                    {tx.category}
                  </Badge>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-right">
                  <div className={`inline-flex items-center justify-end gap-1 px-2.5 py-1 rounded-md font-bold text-sm ${
                    tx.type === 'income' 
                      ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400' 
                      : 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400'
                  }`}>
                    {tx.type === 'income' ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount, currency)}
                  </div>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    {isAdmin && (
                      <>
                        <Button variant="ghost" size="icon" onClick={() => onEdit(tx)} className="h-8 w-8 hover:text-accent-primary">
                          <FileEdit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => onDelete(tx.id)} className="h-8 w-8 hover:text-semantic-negative hover:bg-red-100 dark:hover:bg-red-900/30">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

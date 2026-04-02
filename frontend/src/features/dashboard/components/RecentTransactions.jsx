import React from 'react'
import { format } from 'date-fns'
import { ArrowDownRight, ArrowUpRight, FileEdit, Trash2, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatCurrency } from '@/utils/formatCurrency'
import { useSettingsStore } from '@/store/useSettingsStore'
import { useAuthStore } from '@/store/useAuthStore'
import { Link } from 'react-router-dom'

export function RecentTransactions({ transactions, onEdit, onDelete }) {
  const { currency } = useSettingsStore()
  const { role } = useAuthStore()
  const isAdmin = role === 'admin'
  
  if (transactions.length === 0) {
    return (
      <div className="flex h-32 items-center justify-center rounded-xl border border-dashed border-border bg-bg-surface/50 text-text-muted">
        No recent transactions.
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary">Recent Transactions</h3>
        <Link to="/transactions" className="text-sm font-medium text-accent-primary hover:underline flex items-center gap-1">
          View All <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      
      <div className="rounded-xl border border-border bg-bg-surface overflow-hidden">
        <ul className="divide-y divide-border">
          {transactions.slice(0, 5).map((tx) => (
            <li key={tx.id} className="p-4 hover:bg-bg-surface-hover transition-colors flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                  tx.type === 'income' ? 'bg-green-100 dark:bg-green-900/30 text-green-600' : 'bg-red-100 dark:bg-red-900/30 text-red-600'
                }`}>
                  {tx.type === 'income' ? <ArrowUpRight className="h-5 w-5" /> : <ArrowDownRight className="h-5 w-5" />}
                </div>
                <div>
                  <p className="font-medium text-text-primary">{tx.description}</p>
                  <p className="text-xs text-text-muted">{format(new Date(tx.date), 'MMM dd, yyyy')} • {tx.category}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <p className={`font-bold ${tx.type === 'income' ? 'text-semantic-positive' : 'text-text-primary'}`}>
                  {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount, currency)}
                </p>
                {isAdmin && (
                  <div className="flex opacity-0 group-hover:opacity-100 transition-opacity gap-1">
                    <Button variant="ghost" size="icon" onClick={() => onEdit(tx)} className="h-8 w-8 hover:text-accent-primary">
                      <FileEdit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => onDelete(tx.id)} className="h-8 w-8 hover:text-semantic-negative">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

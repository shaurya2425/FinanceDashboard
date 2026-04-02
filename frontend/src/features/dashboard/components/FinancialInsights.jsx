import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Zap, TrendingUp, AlertCircle } from 'lucide-react'

export function FinancialInsights({ transactions, stats }) {
  // Simple logic to find the biggest expense category
  const getTopExpenseCategory = () => {
    const categories = {}
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        categories[t.category] = (categories[t.category] || 0) + t.amount
      })
    
    let topCat = 'None'
    let max = 0
    for (const [cat, val] of Object.entries(categories)) {
      if (val > max) {
        max = val
        topCat = cat
      }
    }
    return { name: topCat, amount: max }
  }

  const topExpense = getTopExpenseCategory()
  const expenseRatio = stats.income > 0 ? (stats.expenses / stats.income) * 100 : 0

  return (
    <Card className="col-span-1 border-accent-primary/20 bg-accent-primary/5">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-accent-primary" />
          <CardTitle>Financial Insights</CardTitle>
        </div>
        <CardDescription>Automated observations from your records.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {transactions.length > 0 ? (
          <>
            <div className="flex items-start gap-3 rounded-lg bg-bg-surface p-3 shadow-sm border border-border">
              <TrendingUp className="mt-1 h-4 w-4 text-semantic-positive" />
              <div>
                <p className="text-sm font-semibold">Spending Pattern</p>
                <p className="text-xs text-text-secondary">
                  Your top spending is in <span className="font-bold text-text-primary">{topExpense.name}</span>. 
                  Consider setting a budget for this category.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg bg-bg-surface p-3 shadow-sm border border-border">
              <AlertCircle className="mt-1 h-4 w-4 text-semantic-warning" />
              <div>
                <p className="text-sm font-semibold">Savings Rate</p>
                <p className="text-xs text-text-secondary">
                  You are spending <span className="font-bold text-text-primary">{expenseRatio.toFixed(0)}%</span> of your monthly income. 
                  {expenseRatio > 80 ? ' This is a bit high, try to reduce expenses.' : ' Excellent! You have a healthy savings margin.'}
                </p>
              </div>
            </div>
          </>
        ) : (
          <p className="text-sm text-text-muted italic">Add transactions to generate smart insights.</p>
        )}
      </CardContent>
    </Card>
  )
}

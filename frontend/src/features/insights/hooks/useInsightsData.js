import { useMemo } from 'react'
import { useTransactionStore } from '@/store/useTransactionStore'
import { startOfMonth, isAfter, isBefore, subMonths, format } from 'date-fns'

export function useInsightsData() {
  const { transactions, initTransactions } = useTransactionStore()

  const data = useMemo(() => {
    if (!transactions.length) return null

    const now = new Date()
    const currentMonthStart = startOfMonth(now)
    const lastMonthStart = subMonths(currentMonthStart, 1)

    // Current month operations
    const currentMonthTx = transactions.filter(tx => isAfter(new Date(tx.date), currentMonthStart))
    
    // Group categories
    const currentMonthExp = currentMonthTx.filter(tx => tx.type === 'expense')
    const grouped = currentMonthExp.reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount
      return acc
    }, {})
    
    const topCategoryKV = Object.entries(grouped).sort((a,b) => b[1] - a[1])[0]
    
    // Last month operations
    const lastMonthTx = transactions.filter(tx => {
      const dt = new Date(tx.date)
      return isAfter(dt, lastMonthStart) && isBefore(dt, currentMonthStart)
    })
    const lastMonthExpGrouped = lastMonthTx.filter(tx => tx.type === 'expense').reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount
      return acc
    }, {})

    let topCategoryInsight = { name: 'None', amount: 0, growth: 0 }
    
    if (topCategoryKV) {
      const name = topCategoryKV[0]
      const amount = topCategoryKV[1]
      const lastMonthAmount = lastMonthExpGrouped[name] || 0
      const growth = lastMonthAmount > 0 ? ((amount - lastMonthAmount) / lastMonthAmount) * 100 : 100
      topCategoryInsight = { name, amount, growth }
    }

    // Monthly Comparison Chart Data (last 4 months)
    const comparisonData = []
    for (let i = 3; i >= 0; i--) {
      const ms = startOfMonth(subMonths(now, i))
      const me = startOfMonth(subMonths(now, i - 1))
      
      const mtx = transactions.filter(tx => {
        const d = new Date(tx.date)
        return i === 0 ? isAfter(d, ms) : (isAfter(d, ms) && isBefore(d, me))
      })

      comparisonData.push({
        name: format(ms, 'MMM'),
        income: mtx.filter(x => x.type === 'income').reduce((s, x) => s + x.amount, 0),
        expense: mtx.filter(x => x.type === 'expense').reduce((s, x) => s + x.amount, 0),
      })
    }

    // Smart Observation
    const recentExp = currentMonthExp.reduce((s, x) => s + x.amount, 0)
    const lastMExp = lastMonthTx.filter(tx => tx.type === 'expense').reduce((s, x) => s + x.amount, 0)

    let velocityMessage = ""
    if (recentExp > lastMExp) {
      velocityMessage = `You're spending ${((recentExp - lastMExp) / lastMExp * 100).toFixed(0)}% faster this month compared to last.`
    } else {
      velocityMessage = "You're on track! Your overall spending is lower or matching last month's pace."
    }

    return { topCategoryInsight, comparisonData, velocityMessage }

  }, [transactions])

  return { ...data, initTransactions, transactions }
}

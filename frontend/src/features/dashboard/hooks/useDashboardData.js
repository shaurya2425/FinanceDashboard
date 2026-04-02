import { useMemo } from 'react'
import { useTransactionStore } from '@/store/useTransactionStore'
import { startOfMonth, isAfter, isBefore, subMonths, format } from 'date-fns'

export function useDashboardData() {
  const { transactions, initTransactions } = useTransactionStore()

  const stats = useMemo(() => {
    if (!transactions.length) return { balance: 0, income: 0, expense: 0, savingsRate: 0, priorIncome: 0, priorExpense: 0 }

    const now = new Date()
    const currentMonthStart = startOfMonth(now)
    const lastMonthStart = subMonths(currentMonthStart, 1)

    // Current month stats
    const currentMonthTx = transactions.filter(tx => isAfter(new Date(tx.date), currentMonthStart))
    const income = currentMonthTx.filter(tx => tx.type === 'income').reduce((sum, tx) => sum + tx.amount, 0)
    const expense = currentMonthTx.filter(tx => tx.type === 'expense').reduce((sum, tx) => sum + tx.amount, 0)

    // Last month stats
    const lastMonthTx = transactions.filter(tx => {
      const dt = new Date(tx.date)
      return isAfter(dt, lastMonthStart) && isBefore(dt, currentMonthStart)
    })
    const priorIncome = lastMonthTx.filter(tx => tx.type === 'income').reduce((sum, tx) => sum + tx.amount, 0)
    const priorExpense = lastMonthTx.filter(tx => tx.type === 'expense').reduce((sum, tx) => sum + tx.amount, 0)

    // Overall balance (simplified as all time income - all time expense)
    const totalIncome = transactions.filter(tx => tx.type === 'income').reduce((sum, tx) => sum + tx.amount, 0)
    const totalExpense = transactions.filter(tx => tx.type === 'expense').reduce((sum, tx) => sum + tx.amount, 0)
    const balance = totalIncome - totalExpense

    const savingsRate = income > 0 ? ((income - expense) / income) * 100 : 0

    return { balance, income, expense, savingsRate, priorIncome, priorExpense }
  }, [transactions])

  const balanceTrend = useMemo(() => {
    // Generate last 6 months trend data
    const data = []
    const now = new Date()
    for (let i = 5; i >= 0; i--) {
      const monthStart = startOfMonth(subMonths(now, i))
      const monthEnd = startOfMonth(subMonths(now, i - 1))
      
      const monthTxs = transactions.filter(tx => {
        const d = new Date(tx.date)
        return i === 0 ? isAfter(d, monthStart) : (isAfter(d, monthStart) && isBefore(d, monthEnd))
      })

      const inc = monthTxs.filter(tx => tx.type === 'income').reduce((s, tx) => s + tx.amount, 0)
      const exp = monthTxs.filter(tx => tx.type === 'expense').reduce((s, tx) => s + tx.amount, 0)
      
      // Calculate a rolling balance for visual
      // For simplicity in mock, just use net for month + an arbitrary base
      const net = inc - exp
      const prevBal = data.length > 0 ? data[data.length - 1].balance : 5000 
      
      data.push({
        name: format(monthStart, 'MMM'),
        balance: prevBal + net,
        income: inc,
        expense: exp
      })
    }
    return data
  }, [transactions])

  const spendingByCategory = useMemo(() => {
    const currentMonthStart = startOfMonth(new Date())
    const currentMonthTx = transactions.filter(tx => 
      tx.type === 'expense' && isAfter(new Date(tx.date), currentMonthStart)
    )

    const grouped = currentMonthTx.reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount
      return acc
    }, {})

    // Sort by largest
    const sorted = Object.keys(grouped).map(k => ({
      name: k,
      value: grouped[k]
    })).sort((a, b) => b.value - a.value)

    return sorted
  }, [transactions])

  return { stats, balanceTrend, spendingByCategory, initTransactions }
}

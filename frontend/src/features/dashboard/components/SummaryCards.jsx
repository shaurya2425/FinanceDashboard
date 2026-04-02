import React from 'react'
import { motion } from 'framer-motion'
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { useSettingsStore } from '@/store/useSettingsStore'
import { formatCurrency } from '@/utils/formatCurrency'

export function SummaryCards({ stats }) {
  const { currency } = useSettingsStore()
  const formatPercent = (val) => `${val > 0 ? '+' : ''}${val.toFixed(1)}%`

  // Calculate MoM growth
  const incGrowth = stats.priorIncome ? ((stats.income - stats.priorIncome) / stats.priorIncome) * 100 : 0
  const expGrowth = stats.priorExpense ? ((stats.expense - stats.priorExpense) / stats.priorExpense) * 100 : 0

  const items = [
    {
      title: 'Total Balance',
      value: stats.balance,
      icon: Wallet,
      color: 'text-accent-primary',
      bg: 'bg-accent-primary-subtle',
      trend: null, // Total balance trend is complex, skip for simple UI
    },
    {
      title: 'Monthly Income',
      value: stats.income,
      icon: TrendingUp,
      color: 'text-semantic-positive',
      bg: 'bg-green-100 dark:bg-green-900/30',
      trend: incGrowth,
      invertTrend: false // Higher is better
    },
    {
      title: 'Monthly Expenses',
      value: stats.expense,
      icon: TrendingDown,
      color: 'text-semantic-negative',
      bg: 'bg-red-100 dark:bg-red-900/30',
      trend: expGrowth,
      invertTrend: true // Lower is better
    },
    {
      title: 'Savings Rate',
      value: `${stats.savingsRate.toFixed(1)}%`,
      isRaw: true,
      icon: PiggyBank,
      color: 'text-semantic-info',
      bg: 'bg-blue-100 dark:bg-blue-900/30',
      trend: null
    }
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemAnim = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  }

  return (
    <motion.div 
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {items.map((item, idx) => {
        let isPositiveTrend = true
        if (item.trend !== null) {
          isPositiveTrend = item.invertTrend ? item.trend <= 0 : item.trend >= 0
        }

        return (
          <motion.div key={idx} variants={itemAnim} className="h-full">
            <Card className="h-full flex flex-col justify-between">
              <CardContent className="p-6 flex flex-col justify-between h-full">
                <div className="flex items-center gap-4">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${item.bg}`}>
                    <item.icon className={`h-6 w-6 shrink-0 ${item.color}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-secondary">{item.title}</p>
                    <h4 className="text-2xl font-bold text-text-primary tracking-tight">
                      {item.isRaw ? item.value : formatCurrency(item.value, currency)}
                    </h4>
                  </div>
                </div>
                {item.trend !== null ? (
                  <div className="mt-4 flex items-center text-sm">
                    <span className={`font-semibold ${isPositiveTrend ? 'text-semantic-positive' : 'text-semantic-negative'}`}>
                      {formatPercent(item.trend)}
                    </span>
                    <span className="ml-2 text-text-muted">vs last month</span>
                  </div>
                ) : (
                  <div className="mt-4 h-5"></div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )
      })}
    </motion.div>
  )
}

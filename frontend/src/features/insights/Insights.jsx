import React, { useEffect, useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from 'recharts'
import { Lightbulb, TrendingUp, TrendingDown, Target, Filter } from 'lucide-react'
import { useInsightsData } from './hooks/useInsightsData'
import { useThemeStore } from '@/store/useThemeStore'
import { useSettingsStore } from '@/store/useSettingsStore'
import { formatCurrency } from '@/utils/formatCurrency'

export function Insights() {
  const { topCategoryInsight, comparisonData, velocityMessage, initTransactions, transactions } = useInsightsData()
  const { theme } = useThemeStore()
  const { currency, categories } = useSettingsStore()

  // Deep Analytics State
  const [selectedCat, setSelectedCat] = useState('Food & Dining')

  useEffect(() => {
    initTransactions()
  }, [initTransactions])

  const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)

  if (!topCategoryInsight) {
    return <div className="p-8 text-center text-text-muted">Loading insights...</div>
  }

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

  // Colors for Bar Chart
  const colIncome = isDark ? '#4ADE80' : '#16A34A'
  const colExpense = isDark ? '#F87171' : '#DC2626'
  const colorGrid = isDark ? '#1E293B' : '#E2E8F0'
  const colorText = isDark ? '#94A3B8' : '#64748B'
  const colTrend = isDark ? '#38BDF8' : '#0284C7'

  // Dynamic Category Analytics Computation
  const categoryAnalytics = useMemo(() => {
    if (!transactions || !selectedCat) return null
    const txCat = transactions.filter(tx => tx.category === selectedCat)
    
    // Total historical
    const totalCount = txCat.length
    const totalVol = txCat.reduce((acc, tx) => acc + tx.amount, 0)
    
    // Monthly history points mapping for line chart (Last 6 months)
    const historyData = []
    const now = new Date()
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const label = d.toLocaleString('default', { month: 'short' })
      const mtx = txCat.filter(tx => {
        const td = new Date(tx.date)
        return td.getMonth() === d.getMonth() && td.getFullYear() === d.getFullYear()
      })
      const vol = mtx.reduce((s, x) => s + x.amount, 0)
      historyData.push({ name: label, amount: vol })
    }

    return { totalCount, totalVol, historyData }
  }, [transactions, selectedCat])

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-text-primary">Financial Insights</h2>
        <p className="text-text-secondary">AI-driven observations about your spending habits.</p>
      </div>

      <motion.div 
        className="grid gap-6 md:grid-cols-2"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={itemAnim}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-accent-primary" /> 
                Highest Spending Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mt-4">
                <span className="text-sm text-text-secondary">This month</span>
                <div className="text-3xl font-bold text-text-primary mt-1 mb-2">
                  {topCategoryInsight.name}
                </div>
                <div className="text-xl font-semibold text-semantic-negative">
                  {formatCurrency(topCategoryInsight.amount, currency)}
                </div>
                
                <div className="mt-6 flex items-center text-sm">
                  {topCategoryInsight.growth > 0 ? (
                    <span className="flex items-center font-medium text-semantic-negative">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      +{topCategoryInsight.growth.toFixed(1)}%
                    </span>
                  ) : (
                    <span className="flex items-center font-medium text-semantic-positive">
                      <TrendingDown className="h-4 w-4 mr-1" />
                      {topCategoryInsight.growth.toFixed(1)}%
                    </span>
                  )}
                  <span className="ml-2 text-text-muted">vs previous month</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemAnim}>
          <Card className="h-full bg-accent-primary-subtle border-accent-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-accent-primary">
                <Lightbulb className="h-5 w-5" /> 
                Smart Observation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mt-4 text-lg font-medium text-text-primary leading-relaxed">
                {velocityMessage}
              </p>
              <p className="mt-4 text-sm text-text-secondary">
                Consistently checking your transactions helps reduce unnecessary subscriptions and impulse buys. Keep your alerts active!
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemAnim} className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Cash Flow Comparison</CardTitle>
              <CardDescription>Income vs Expenses over the last 4 months</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }} barGap={8}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={colorGrid} />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: colorText, fontSize: 12 }} 
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: colorText, fontSize: 12 }}
                      tickFormatter={(value) => `$${value}`}
                      dx={-10}
                    />
                    <Tooltip 
                      cursor={{ fill: 'var(--color-bg-surface-hover)' }}
                      contentStyle={{ 
                        backgroundColor: 'var(--color-bg-surface)', 
                        borderColor: 'var(--color-border)',
                        borderRadius: 'var(--radius)',
                        color: 'var(--color-text-primary)'
                      }}
                      formatter={(value) => formatCurrency(value, currency)}
                    />
                    <Legend 
                      verticalAlign="top" 
                      height={36} 
                      wrapperStyle={{ paddingBottom: '20px' }}
                      iconType="circle"
                    />
                    <Bar dataKey="income" name="Income" fill={colIncome} radius={[4, 4, 0, 0]} maxBarSize={50} />
                    <Bar dataKey="expense" name="Expenses" fill={colExpense} radius={[4, 4, 0, 0]} maxBarSize={50} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Deep Category Analytics */}
        <motion.div variants={itemAnim} className="md:col-span-2">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle>In-Depth Category Analytics</CardTitle>
                <CardDescription>Deep dive into specific spending or income streams</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-text-muted" />
                <select
                  value={selectedCat}
                  onChange={e => setSelectedCat(e.target.value)}
                  className="h-9 rounded-md border border-border bg-bg-primary px-3 py-1 text-sm text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {categories.map(c => (
                    <option key={c.id} value={c.name}>{c.emoji} {c.name}</option>
                  ))}
                </select>
              </div>
            </CardHeader>
            <CardContent>
              {categoryAnalytics && categoryAnalytics.totalCount > 0 ? (
                <div className="space-y-6 mt-2">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl border border-border bg-bg-surface p-4">
                      <p className="text-sm font-medium text-text-secondary">Historical Volume</p>
                      <h4 className="mt-1 text-2xl font-bold text-text-primary">{formatCurrency(categoryAnalytics.totalVol, currency)}</h4>
                    </div>
                    <div className="rounded-xl border border-border bg-bg-surface p-4">
                      <p className="text-sm font-medium text-text-secondary">Total Records Logged</p>
                      <h4 className="mt-1 text-2xl font-bold text-text-primary">{categoryAnalytics.totalCount} entries</h4>
                    </div>
                  </div>

                  <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={categoryAnalytics.historyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={colorGrid} />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: colorText, fontSize: 12 }} dy={10} />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: colorText, fontSize: 12 }}
                          tickFormatter={(value) => new Intl.NumberFormat(currency === 'USD' ? 'en-US' : currency === 'EUR' ? 'de-DE' : currency === 'INR' ? 'en-IN' : 'en-GB', {style: 'currency', currency, maximumFractionDigits: 0, notation: 'compact'}).format(value)}
                          dx={-10}
                        />
                        <Tooltip 
                          contentStyle={{ backgroundColor: 'var(--color-bg-surface)', borderColor: 'var(--color-border)', borderRadius: 'var(--radius)' }}
                          formatter={(value) => formatCurrency(value, currency)}
                        />
                        <Line type="monotone" dataKey="amount" name="Volume" stroke={colTrend} strokeWidth={3} dot={{ r: 4, fill: colTrend, strokeWidth: 0 }} activeDot={{ r: 6 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              ) : (
                <div className="flex h-40 items-center justify-center text-text-muted mt-2">
                  No historical data found for {selectedCat}.
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

      </motion.div>
    </div>
  )
}

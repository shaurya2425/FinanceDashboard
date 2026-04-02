import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useThemeStore } from '@/store/useThemeStore'
import { useSettingsStore } from '@/store/useSettingsStore'
import { formatCurrency } from '@/utils/formatCurrency'

export function BalanceTrendChart({ data }) {
  const { theme } = useThemeStore()
  const { currency } = useSettingsStore()
  
  // Actually detect system theme if 'system' is selected 
  // For Recharts colors, we manually map HEX codes since it maps to internal canvas
  const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)

  // Primary Accent color
  const colorPrimary = isDark ? '#22D3EE' : '#0E7490'
  const colorGrid = isDark ? '#1E293B' : '#E2E8F0'
  const colorText = isDark ? '#94A3B8' : '#64748B'

  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Balance Trend</CardTitle>
            <CardDescription>Your portfolio balance over the last 6 months</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colorPrimary} stopOpacity={0.3} />
                <stop offset="95%" stopColor={colorPrimary} stopOpacity={0} />
              </linearGradient>
            </defs>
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
              tickFormatter={(value) => new Intl.NumberFormat(currency === 'USD' ? 'en-US' : currency === 'EUR' ? 'de-DE' : currency === 'INR' ? 'en-IN' : 'en-GB', {style: 'currency', currency, maximumFractionDigits: 0}).format(value)}
              dx={-10}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'var(--color-bg-surface)', 
                borderColor: 'var(--color-border)',
                borderRadius: 'var(--radius)',
                color: 'var(--color-text-primary)'
              }}
              itemStyle={{ color: colorPrimary }}
              formatter={(value) => formatCurrency(value, currency)}
            />
            <Area 
              type="monotone" 
              dataKey="balance" 
              stroke={colorPrimary} 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorBalance)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

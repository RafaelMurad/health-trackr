'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { FadeInUp } from '@/components/ui/motion'

const weeklyData = [
  { day: 'Mon', weight: 75.5, steps: 8200, sleep: 7.2, water: 1800 },
  { day: 'Tue', weight: 75.3, steps: 9100, sleep: 7.8, water: 2100 },
  { day: 'Wed', weight: 75.4, steps: 7500, sleep: 6.5, water: 1600 },
  { day: 'Thu', weight: 75.2, steps: 10200, sleep: 8.0, water: 2000 },
  { day: 'Fri', weight: 75.0, steps: 8800, sleep: 7.5, water: 1900 },
  { day: 'Sat', weight: 75.1, steps: 6500, sleep: 8.5, water: 2200 },
  { day: 'Sun', weight: 75.2, steps: 8432, sleep: 7.5, water: 1800 },
]

const tabs = [
  { id: 'weight', label: 'Weight', color: '#22c55e', dataKey: 'weight' },
  { id: 'steps', label: 'Steps', color: '#06b6d4', dataKey: 'steps' },
  { id: 'sleep', label: 'Sleep', color: '#8b5cf6', dataKey: 'sleep' },
  { id: 'water', label: 'Water', color: '#0891b2', dataKey: 'water' },
]

export function WeeklyChart() {
  const [activeTab, setActiveTab] = useState('weight')
  const activeConfig = tabs.find((t) => t.id === activeTab)!

  return (
    <FadeInUp>
      <Card variant="glass" padding="lg">
        <CardHeader className="mb-6">
          <div className="flex items-center justify-between">
            <CardTitle>Weekly Overview</CardTitle>
            <div className="flex gap-2">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400'
                      : 'text-dark-500 hover:bg-dark-100 dark:hover:bg-dark-800'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {tab.label}
                </motion.button>
              ))}
            </div>
          </div>
        </CardHeader>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id={`gradient-${activeTab}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={activeConfig.color} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={activeConfig.color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.3} />
              <XAxis
                dataKey="day"
                stroke="#94a3b8"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#94a3b8"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => value.toLocaleString()}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                  padding: '12px 16px',
                }}
                labelStyle={{ fontWeight: 600, marginBottom: 4 }}
              />
              <Area
                type="monotone"
                dataKey={activeConfig.dataKey}
                stroke={activeConfig.color}
                strokeWidth={3}
                fill={`url(#gradient-${activeTab})`}
                dot={{ fill: activeConfig.color, strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </FadeInUp>
  )
}

export default WeeklyChart

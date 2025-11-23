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
  ReferenceLine,
} from 'recharts'
import { Card, CardHeader, CardTitle, MetricCard } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/motion'
import {
  Scale,
  Plus,
  TrendingDown,
  TrendingUp,
  Target,
  Calendar,
  ChevronDown,
} from 'lucide-react'

// Sample data
const weightData = [
  { date: 'Jan 1', weight: 78.5 },
  { date: 'Jan 8', weight: 78.2 },
  { date: 'Jan 15', weight: 77.8 },
  { date: 'Jan 22', weight: 77.5 },
  { date: 'Jan 29', weight: 77.0 },
  { date: 'Feb 5', weight: 76.5 },
  { date: 'Feb 12', weight: 76.2 },
  { date: 'Feb 19', weight: 75.8 },
  { date: 'Feb 26', weight: 75.5 },
  { date: 'Mar 5', weight: 75.2 },
]

const recentEntries = [
  { date: 'Today', weight: 75.2, change: -0.3 },
  { date: 'Yesterday', weight: 75.5, change: -0.2 },
  { date: 'Mar 3', weight: 75.7, change: 0.1 },
  { date: 'Mar 2', weight: 75.6, change: -0.4 },
  { date: 'Mar 1', weight: 76.0, change: -0.2 },
]

export default function WeightPage() {
  const [showAddForm, setShowAddForm] = useState(false)
  const [newWeight, setNewWeight] = useState('')

  const currentWeight = 75.2
  const targetWeight = 70
  const startWeight = 78.5
  const progress = ((startWeight - currentWeight) / (startWeight - targetWeight)) * 100

  return (
    <div className="space-y-6">
      {/* Header */}
      <FadeInUp className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-dark-900 dark:text-dark-50">
            Weight Tracking
          </h1>
          <p className="text-dark-500 dark:text-dark-400">
            Monitor your weight journey and track progress towards your goals
          </p>
        </div>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          leftIcon={<Plus className="h-5 w-5" />}
        >
          Log Weight
        </Button>
      </FadeInUp>

      {/* Add form */}
      {showAddForm && (
        <FadeInUp>
          <Card variant="glass" padding="lg">
            <div className="flex items-end gap-4">
              <div className="flex-1 max-w-xs">
                <Input
                  type="number"
                  label="Current Weight"
                  placeholder="75.0"
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  rightIcon={<span className="text-dark-400">kg</span>}
                />
              </div>
              <Button>Save</Button>
              <Button variant="ghost" onClick={() => setShowAddForm(false)}>
                Cancel
              </Button>
            </div>
          </Card>
        </FadeInUp>
      )}

      {/* Stats cards */}
      <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StaggerItem>
          <MetricCard
            title="Current Weight"
            value={currentWeight}
            unit="kg"
            icon={<Scale className="h-6 w-6" />}
            color="brand"
          />
        </StaggerItem>
        <StaggerItem>
          <MetricCard
            title="Target Weight"
            value={targetWeight}
            unit="kg"
            icon={<Target className="h-6 w-6" />}
            color="hydration"
          />
        </StaggerItem>
        <StaggerItem>
          <MetricCard
            title="Lost So Far"
            value={(startWeight - currentWeight).toFixed(1)}
            unit="kg"
            icon={<TrendingDown className="h-6 w-6" />}
            trend={{ value: 12, isPositive: true }}
            color="brand"
          />
        </StaggerItem>
        <StaggerItem>
          <MetricCard
            title="To Goal"
            value={(currentWeight - targetWeight).toFixed(1)}
            unit="kg left"
            icon={<Target className="h-6 w-6" />}
            color="energy"
          />
        </StaggerItem>
      </StaggerContainer>

      {/* Progress to goal */}
      <FadeInUp>
        <Card variant="glass" padding="lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-dark-900 dark:text-dark-50">
                Progress to Goal
              </h3>
              <p className="text-sm text-dark-500">
                {startWeight} kg → {targetWeight} kg
              </p>
            </div>
            <span className="text-2xl font-bold text-brand-500">
              {progress.toFixed(0)}%
            </span>
          </div>
          <Progress
            value={progress}
            size="lg"
            color="brand"
            variant="gradient"
          />
          <div className="flex justify-between mt-2 text-xs text-dark-400">
            <span>Start: {startWeight} kg</span>
            <span>Current: {currentWeight} kg</span>
            <span>Goal: {targetWeight} kg</span>
          </div>
        </Card>
      </FadeInUp>

      {/* Chart */}
      <FadeInUp>
        <Card variant="glass" padding="lg">
          <CardHeader className="mb-6">
            <div className="flex items-center justify-between">
              <CardTitle>Weight History</CardTitle>
              <div className="flex gap-2">
                {['1M', '3M', '6M', '1Y', 'All'].map((period) => (
                  <motion.button
                    key={period}
                    className="px-3 py-1.5 rounded-lg text-sm font-medium text-dark-500 hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {period}
                  </motion.button>
                ))}
              </div>
            </div>
          </CardHeader>

          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weightData}>
                <defs>
                  <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.3} />
                <XAxis
                  dataKey="date"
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
                  domain={['dataMin - 2', 'dataMax + 2']}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                  }}
                />
                <ReferenceLine
                  y={targetWeight}
                  stroke="#06b6d4"
                  strokeDasharray="5 5"
                  label={{ value: 'Goal', fill: '#06b6d4', fontSize: 12 }}
                />
                <Area
                  type="monotone"
                  dataKey="weight"
                  stroke="#22c55e"
                  strokeWidth={3}
                  fill="url(#weightGradient)"
                  dot={{ fill: '#22c55e', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </FadeInUp>

      {/* Recent entries */}
      <FadeInUp>
        <Card variant="glass" padding="lg">
          <CardHeader className="mb-4">
            <div className="flex items-center justify-between">
              <CardTitle>Recent Entries</CardTitle>
              <Button variant="ghost" size="sm" rightIcon={<ChevronDown className="h-4 w-4" />}>
                View All
              </Button>
            </div>
          </CardHeader>

          <div className="space-y-3">
            {recentEntries.map((entry, index) => (
              <motion.div
                key={entry.date}
                className="flex items-center justify-between p-4 rounded-xl bg-dark-50 dark:bg-dark-800/50 hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors cursor-pointer"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 4 }}
              >
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-brand-500" />
                  </div>
                  <div>
                    <p className="font-medium text-dark-900 dark:text-dark-50">
                      {entry.date}
                    </p>
                    <p className="text-sm text-dark-500">{entry.weight} kg</p>
                  </div>
                </div>
                <div
                  className={`flex items-center gap-1 text-sm font-medium ${
                    entry.change < 0 ? 'text-brand-500' : 'text-cardio-500'
                  }`}
                >
                  {entry.change < 0 ? (
                    <TrendingDown className="h-4 w-4" />
                  ) : (
                    <TrendingUp className="h-4 w-4" />
                  )}
                  {entry.change > 0 ? '+' : ''}
                  {entry.change} kg
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </FadeInUp>
    </div>
  )
}

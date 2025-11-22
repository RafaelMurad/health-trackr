'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts'
import { Card, CardHeader, CardTitle, MetricCard } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CircularProgress } from '@/components/ui/progress'
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/motion'
import { Moon, Sun, Sunrise, Clock, Star, TrendingUp, Plus, Zap } from 'lucide-react'

const weeklyData = [
  { day: 'Mon', hours: 7.2, quality: 4, deep: 1.5, light: 4.2, rem: 1.5 },
  { day: 'Tue', hours: 7.8, quality: 4, deep: 1.8, light: 4.5, rem: 1.5 },
  { day: 'Wed', hours: 6.5, quality: 3, deep: 1.2, light: 3.8, rem: 1.5 },
  { day: 'Thu', hours: 8.0, quality: 5, deep: 2.0, light: 4.2, rem: 1.8 },
  { day: 'Fri', hours: 7.5, quality: 4, deep: 1.7, light: 4.3, rem: 1.5 },
  { day: 'Sat', hours: 8.5, quality: 5, deep: 2.2, light: 4.5, rem: 1.8 },
  { day: 'Sun', hours: 7.5, quality: 4, deep: 1.8, light: 4.0, rem: 1.7 },
]

const sleepStages = [
  { name: 'Deep Sleep', value: 1.8, color: 'bg-calm-600', percentage: 24 },
  { name: 'Light Sleep', value: 4.0, color: 'bg-calm-400', percentage: 53 },
  { name: 'REM Sleep', value: 1.7, color: 'bg-calm-300', percentage: 23 },
]

export default function SleepPage() {
  const [selectedDay, setSelectedDay] = useState(6) // Sunday

  const lastNightSleep = {
    hours: 7.5,
    quality: 4,
    bedtime: '22:30',
    wakeup: '06:00',
    deep: 1.8,
    light: 4.0,
    rem: 1.7,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <FadeInUp className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-dark-900 dark:text-dark-50">
            Sleep Tracking
          </h1>
          <p className="text-dark-500 dark:text-dark-400">
            Monitor your sleep patterns and improve your rest quality
          </p>
        </div>
        <Button leftIcon={<Plus className="h-5 w-5" />}>Log Sleep</Button>
      </FadeInUp>

      {/* Stats */}
      <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StaggerItem>
          <MetricCard
            title="Last Night"
            value={lastNightSleep.hours}
            unit="hours"
            icon={<Moon className="h-6 w-6" />}
            color="calm"
          />
        </StaggerItem>
        <StaggerItem>
          <MetricCard
            title="Sleep Quality"
            value={lastNightSleep.quality}
            unit="/ 5"
            icon={<Star className="h-6 w-6" />}
            color="energy"
          />
        </StaggerItem>
        <StaggerItem>
          <MetricCard
            title="Weekly Average"
            value="7.6"
            unit="hours"
            icon={<TrendingUp className="h-6 w-6" />}
            trend={{ value: 5, isPositive: true }}
            color="calm"
          />
        </StaggerItem>
        <StaggerItem>
          <MetricCard
            title="Sleep Score"
            value="85"
            unit="/ 100"
            icon={<Zap className="h-6 w-6" />}
            color="brand"
          />
        </StaggerItem>
      </StaggerContainer>

      {/* Main content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Sleep timeline */}
        <FadeInUp className="lg:col-span-2">
          <Card variant="glass" padding="lg">
            <CardHeader className="mb-6">
              <div className="flex items-center justify-between">
                <CardTitle>Last Night's Sleep</CardTitle>
                <span className="text-sm text-dark-500">
                  {lastNightSleep.bedtime} - {lastNightSleep.wakeup}
                </span>
              </div>
            </CardHeader>

            {/* Sleep schedule visualization */}
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center gap-2 text-calm-500">
                <Moon className="h-5 w-5" />
                <div>
                  <p className="text-xs text-dark-400">Bedtime</p>
                  <p className="font-semibold">{lastNightSleep.bedtime}</p>
                </div>
              </div>

              <div className="flex-1 relative h-12 rounded-full bg-dark-100 dark:bg-dark-800 overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-calm-600 via-calm-400 to-calm-300 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-bold text-lg drop-shadow">
                    {lastNightSleep.hours}h
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-energy-500">
                <Sun className="h-5 w-5" />
                <div>
                  <p className="text-xs text-dark-400">Wake up</p>
                  <p className="font-semibold">{lastNightSleep.wakeup}</p>
                </div>
              </div>
            </div>

            {/* Sleep stages */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-dark-900 dark:text-dark-50">
                Sleep Stages
              </h4>
              {sleepStages.map((stage, index) => (
                <motion.div
                  key={stage.name}
                  className="space-y-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-dark-600 dark:text-dark-400">{stage.name}</span>
                    <span className="font-medium text-dark-900 dark:text-dark-50">
                      {stage.value}h ({stage.percentage}%)
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-dark-100 dark:bg-dark-800 overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${stage.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${stage.percentage}%` }}
                      transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </FadeInUp>

        {/* Sleep quality */}
        <FadeInUp>
          <Card variant="glass" padding="lg" className="text-center">
            <h3 className="font-semibold text-dark-900 dark:text-dark-50 mb-6">
              Sleep Quality
            </h3>

            <div className="flex justify-center mb-6">
              <CircularProgress
                value={lastNightSleep.quality}
                max={5}
                size={160}
                strokeWidth={12}
                color="calm"
                label="out of 5"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-dark-50 dark:bg-dark-800/50">
                <div className="flex items-center gap-2">
                  <Sunrise className="h-4 w-4 text-energy-500" />
                  <span className="text-sm text-dark-600 dark:text-dark-400">
                    Time to fall asleep
                  </span>
                </div>
                <span className="text-sm font-medium text-dark-900 dark:text-dark-50">
                  12 min
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-dark-50 dark:bg-dark-800/50">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-calm-500" />
                  <span className="text-sm text-dark-600 dark:text-dark-400">
                    Time in bed
                  </span>
                </div>
                <span className="text-sm font-medium text-dark-900 dark:text-dark-50">
                  7h 30m
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-dark-50 dark:bg-dark-800/50">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-brand-500" />
                  <span className="text-sm text-dark-600 dark:text-dark-400">
                    Sleep efficiency
                  </span>
                </div>
                <span className="text-sm font-medium text-brand-500">95%</span>
              </div>
            </div>
          </Card>
        </FadeInUp>
      </div>

      {/* Weekly chart */}
      <FadeInUp>
        <Card variant="glass" padding="lg">
          <CardHeader className="mb-6">
            <CardTitle>Weekly Sleep Pattern</CardTitle>
          </CardHeader>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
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
                  domain={[0, 10]}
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
                  y={8}
                  stroke="#22c55e"
                  strokeDasharray="5 5"
                  label={{ value: 'Goal', fill: '#22c55e', fontSize: 12 }}
                />
                <Bar
                  dataKey="hours"
                  fill="#8b5cf6"
                  radius={[8, 8, 0, 0]}
                  maxBarSize={50}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </FadeInUp>
    </div>
  )
}

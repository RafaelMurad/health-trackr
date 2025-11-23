'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle, MetricCard } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { WaterProgress } from '@/components/ui/progress'
import { FadeInUp, StaggerContainer, StaggerItem, HoverScale } from '@/components/ui/motion'
import { Droplets, Plus, Clock, Target, TrendingUp, Minus } from 'lucide-react'

const quickAmounts = [
  { amount: 250, label: 'Glass', icon: '🥛' },
  { amount: 350, label: 'Bottle', icon: '🍶' },
  { amount: 500, label: 'Large', icon: '🫗' },
  { amount: 1000, label: 'Liter', icon: '🧴' },
]

const todayIntake = [
  { time: '08:00', amount: 250, type: 'Water' },
  { time: '10:30', amount: 350, type: 'Green Tea' },
  { time: '12:15', amount: 500, type: 'Water' },
  { time: '14:00', amount: 250, type: 'Water' },
  { time: '16:30', amount: 250, type: 'Coffee' },
  { time: '18:00', amount: 200, type: 'Water' },
]

const weeklyData = [
  { day: 'Mon', amount: 2100, goal: 2000 },
  { day: 'Tue', amount: 1800, goal: 2000 },
  { day: 'Wed', amount: 2200, goal: 2000 },
  { day: 'Thu', amount: 1950, goal: 2000 },
  { day: 'Fri', amount: 2000, goal: 2000 },
  { day: 'Sat', amount: 1700, goal: 2000 },
  { day: 'Sun', amount: 1800, goal: 2000 },
]

export default function HydrationPage() {
  const [currentIntake, setCurrentIntake] = useState(1800)
  const dailyGoal = 2000

  const addWater = (amount: number) => {
    setCurrentIntake((prev) => Math.min(prev + amount, 5000))
  }

  const removeWater = (amount: number) => {
    setCurrentIntake((prev) => Math.max(prev - amount, 0))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <FadeInUp className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-dark-900 dark:text-dark-50">
            Hydration Tracker
          </h1>
          <p className="text-dark-500 dark:text-dark-400">
            Stay hydrated and track your water intake throughout the day
          </p>
        </div>
      </FadeInUp>

      {/* Main content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Water visualization */}
        <FadeInUp className="lg:col-span-1">
          <Card variant="glass" padding="lg" className="text-center">
            <h3 className="font-semibold text-dark-900 dark:text-dark-50 mb-6">
              Today's Progress
            </h3>

            <div className="flex justify-center mb-6">
              <WaterProgress current={currentIntake} goal={dailyGoal} size="lg" />
            </div>

            <div className="flex items-center justify-center gap-4 mb-6">
              <motion.button
                onClick={() => removeWater(250)}
                className="h-12 w-12 rounded-full bg-dark-100 dark:bg-dark-800 flex items-center justify-center text-dark-600 hover:bg-cardio-100 hover:text-cardio-500 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Minus className="h-5 w-5" />
              </motion.button>
              <span className="text-sm text-dark-500">250ml</span>
              <motion.button
                onClick={() => addWater(250)}
                className="h-12 w-12 rounded-full bg-hydration-500 flex items-center justify-center text-white shadow-glow-hydration"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Plus className="h-5 w-5" />
              </motion.button>
            </div>

            <p className="text-sm text-dark-500 mb-4">
              {currentIntake >= dailyGoal
                ? '🎉 Goal reached!'
                : `${dailyGoal - currentIntake} ml to reach your goal`}
            </p>

            {/* Quick add buttons */}
            <div className="grid grid-cols-2 gap-3">
              {quickAmounts.map((item) => (
                <motion.button
                  key={item.amount}
                  onClick={() => addWater(item.amount)}
                  className="flex items-center gap-2 p-3 rounded-xl border border-dark-200 dark:border-dark-700 hover:border-hydration-500 hover:bg-hydration-50 dark:hover:bg-hydration-900/20 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="text-xl">{item.icon}</span>
                  <div className="text-left">
                    <p className="text-sm font-medium text-dark-900 dark:text-dark-50">
                      {item.label}
                    </p>
                    <p className="text-xs text-dark-400">{item.amount}ml</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </Card>
        </FadeInUp>

        {/* Stats and history */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats */}
          <StaggerContainer className="grid gap-4 sm:grid-cols-3">
            <StaggerItem>
              <MetricCard
                title="Today"
                value={currentIntake}
                unit="ml"
                icon={<Droplets className="h-6 w-6" />}
                progress={(currentIntake / dailyGoal) * 100}
                color="hydration"
              />
            </StaggerItem>
            <StaggerItem>
              <MetricCard
                title="Daily Goal"
                value={dailyGoal}
                unit="ml"
                icon={<Target className="h-6 w-6" />}
                color="brand"
              />
            </StaggerItem>
            <StaggerItem>
              <MetricCard
                title="Weekly Avg"
                value="1,964"
                unit="ml"
                icon={<TrendingUp className="h-6 w-6" />}
                trend={{ value: 8, isPositive: true }}
                color="hydration"
              />
            </StaggerItem>
          </StaggerContainer>

          {/* Weekly overview */}
          <FadeInUp>
            <Card variant="glass" padding="lg">
              <CardHeader className="mb-6">
                <CardTitle>Weekly Overview</CardTitle>
              </CardHeader>

              <div className="flex items-end justify-between gap-2 h-40">
                {weeklyData.map((day, index) => {
                  const percentage = (day.amount / day.goal) * 100
                  const isToday = index === weeklyData.length - 1
                  return (
                    <motion.div
                      key={day.day}
                      className="flex-1 flex flex-col items-center"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="relative w-full max-w-[40px] h-32 bg-dark-100 dark:bg-dark-800 rounded-xl overflow-hidden">
                        <motion.div
                          className={`absolute bottom-0 left-0 right-0 rounded-xl ${
                            percentage >= 100
                              ? 'bg-brand-500'
                              : 'bg-hydration-500'
                          } ${isToday ? 'opacity-100' : 'opacity-70'}`}
                          initial={{ height: 0 }}
                          animate={{ height: `${Math.min(percentage, 100)}%` }}
                          transition={{ duration: 0.8, delay: index * 0.1 }}
                        />
                        {/* Goal line */}
                        <div className="absolute bottom-[100%] left-0 right-0 h-0.5 bg-dark-300 dark:bg-dark-600 -translate-y-1" />
                      </div>
                      <p
                        className={`mt-2 text-xs font-medium ${
                          isToday
                            ? 'text-hydration-500'
                            : 'text-dark-500'
                        }`}
                      >
                        {day.day}
                      </p>
                      <p className="text-xs text-dark-400">
                        {(day.amount / 1000).toFixed(1)}L
                      </p>
                    </motion.div>
                  )
                })}
              </div>
            </Card>
          </FadeInUp>

          {/* Today's log */}
          <FadeInUp>
            <Card variant="glass" padding="lg">
              <CardHeader className="mb-4">
                <div className="flex items-center justify-between">
                  <CardTitle>Today's Log</CardTitle>
                  <span className="text-sm text-dark-400">
                    {todayIntake.length} entries
                  </span>
                </div>
              </CardHeader>

              <div className="space-y-3">
                {todayIntake.map((entry, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-xl bg-dark-50 dark:bg-dark-800/50"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ x: 4 }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-hydration-100 dark:bg-hydration-900/30 flex items-center justify-center">
                        <Droplets className="h-4 w-4 text-hydration-500" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-dark-900 dark:text-dark-50">
                          {entry.type}
                        </p>
                        <div className="flex items-center gap-1 text-xs text-dark-400">
                          <Clock className="h-3 w-3" />
                          {entry.time}
                        </div>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-hydration-500">
                      +{entry.amount}ml
                    </span>
                  </motion.div>
                ))}
              </div>
            </Card>
          </FadeInUp>
        </div>
      </div>
    </div>
  )
}

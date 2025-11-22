'use client'

import { motion } from 'framer-motion'
import { MetricsOverview } from '@/components/dashboard/metrics-overview'
import { WeeklyChart } from '@/components/dashboard/weekly-chart'
import { ActivityFeed } from '@/components/dashboard/activity-feed'
import { GoalsProgress } from '@/components/dashboard/goals-progress'
import { FadeInUp } from '@/components/ui/motion'
import { Card } from '@/components/ui/card'
import { Sparkles, TrendingUp, Calendar } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* AI Insight Banner */}
      <FadeInUp>
        <Card
          variant="gradient"
          padding="md"
          className="relative overflow-hidden"
        >
          <div className="flex items-start gap-4">
            <motion.div
              className="h-12 w-12 rounded-xl bg-brand-500 flex items-center justify-center flex-shrink-0"
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, 0],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="h-6 w-6 text-white" />
            </motion.div>
            <div className="flex-1">
              <h3 className="font-semibold text-dark-900 dark:text-dark-50 mb-1">
                AI Health Insight
              </h3>
              <p className="text-dark-600 dark:text-dark-300 text-sm">
                Great progress this week! Your sleep quality has improved by 15% compared
                to last week. Keep maintaining your bedtime routine for better results.
              </p>
            </div>
            <motion.button
              className="text-sm text-brand-500 hover:text-brand-600 font-medium whitespace-nowrap"
              whileHover={{ x: 4 }}
            >
              View Details →
            </motion.button>
          </div>

          {/* Decorative elements */}
          <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-brand-500/10 blur-2xl" />
        </Card>
      </FadeInUp>

      {/* Quick stats row */}
      <div className="grid gap-4 md:grid-cols-3">
        <FadeInUp delay={0.1}>
          <Card variant="glass" padding="md" hover className="cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-brand-500" />
              </div>
              <div>
                <p className="text-sm text-dark-500">This Week</p>
                <p className="text-xl font-bold text-dark-900 dark:text-dark-50">
                  +2.5kg lost
                </p>
              </div>
            </div>
          </Card>
        </FadeInUp>

        <FadeInUp delay={0.2}>
          <Card variant="glass" padding="md" hover className="cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-hydration-100 dark:bg-hydration-900/30 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-hydration-500" />
              </div>
              <div>
                <p className="text-sm text-dark-500">Streak</p>
                <p className="text-xl font-bold text-dark-900 dark:text-dark-50">
                  7 days 🔥
                </p>
              </div>
            </div>
          </Card>
        </FadeInUp>

        <FadeInUp delay={0.3}>
          <Card variant="glass" padding="md" hover className="cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-calm-100 dark:bg-calm-900/30 flex items-center justify-center">
                <span className="text-2xl">🏆</span>
              </div>
              <div>
                <p className="text-sm text-dark-500">Achievements</p>
                <p className="text-xl font-bold text-dark-900 dark:text-dark-50">
                  12 unlocked
                </p>
              </div>
            </div>
          </Card>
        </FadeInUp>
      </div>

      {/* Metrics Overview */}
      <MetricsOverview />

      {/* Charts and Activity */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <WeeklyChart />
        </div>
        <div>
          <GoalsProgress />
        </div>
      </div>

      {/* Activity Feed */}
      <div className="grid gap-6 lg:grid-cols-2">
        <ActivityFeed />

        {/* Health Tips */}
        <FadeInUp>
          <Card variant="glass" padding="lg">
            <h3 className="font-semibold text-dark-900 dark:text-dark-50 mb-4 flex items-center gap-2">
              <span className="text-xl">💡</span>
              Daily Health Tips
            </h3>
            <div className="space-y-4">
              {[
                {
                  tip: 'Drink a glass of water first thing in the morning to kickstart your metabolism.',
                  category: 'Hydration',
                },
                {
                  tip: 'Take a 5-minute break every hour to stretch and move around.',
                  category: 'Activity',
                },
                {
                  tip: 'Avoid screens 1 hour before bed for better sleep quality.',
                  category: 'Sleep',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="p-4 rounded-xl bg-dark-50 dark:bg-dark-800/50"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ x: 4 }}
                >
                  <p className="text-sm text-dark-700 dark:text-dark-300 mb-2">
                    {item.tip}
                  </p>
                  <span className="text-xs text-brand-500 font-medium">
                    {item.category}
                  </span>
                </motion.div>
              ))}
            </div>
          </Card>
        </FadeInUp>
      </div>
    </div>
  )
}

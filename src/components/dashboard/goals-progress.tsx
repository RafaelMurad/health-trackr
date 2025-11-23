'use client'

import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { CircularProgress } from '@/components/ui/progress'
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/motion'
import { Target, TrendingUp, Award } from 'lucide-react'

const goals = [
  {
    id: 1,
    title: 'Lose 5 kg',
    current: 3.2,
    target: 5,
    unit: 'kg',
    color: 'brand' as const,
    deadline: '2 weeks left',
  },
  {
    id: 2,
    title: 'Walk 10k steps daily',
    current: 8432,
    target: 10000,
    unit: 'steps',
    color: 'hydration' as const,
    deadline: 'Daily goal',
  },
  {
    id: 3,
    title: 'Sleep 8 hours',
    current: 7.5,
    target: 8,
    unit: 'hours',
    color: 'calm' as const,
    deadline: 'Daily goal',
  },
]

const achievements = [
  { icon: '🔥', label: '7-day streak' },
  { icon: '💪', label: '100 workouts' },
  { icon: '🌙', label: 'Sleep master' },
]

export function GoalsProgress() {
  return (
    <FadeInUp>
      <Card variant="glass" padding="lg">
        <CardHeader className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-brand-500" />
              <CardTitle>Goals & Progress</CardTitle>
            </div>
            <motion.button
              className="text-sm text-brand-500 hover:text-brand-600 font-medium"
              whileHover={{ x: 4 }}
            >
              Manage →
            </motion.button>
          </div>
        </CardHeader>

        <StaggerContainer className="space-y-6">
          {goals.map((goal) => {
            const percentage = Math.round((goal.current / goal.target) * 100)
            return (
              <StaggerItem key={goal.id}>
                <motion.div
                  className="flex items-center gap-4"
                  whileHover={{ x: 4 }}
                >
                  <CircularProgress
                    value={goal.current}
                    max={goal.target}
                    size={60}
                    strokeWidth={6}
                    color={goal.color}
                    showValue={false}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-dark-900 dark:text-dark-50 truncate">
                      {goal.title}
                    </p>
                    <p className="text-xs text-dark-500">
                      {goal.current} / {goal.target} {goal.unit}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-brand-500">{percentage}%</p>
                    <p className="text-xs text-dark-400">{goal.deadline}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        {/* Recent achievements */}
        <div className="mt-8 pt-6 border-t border-dark-200 dark:border-dark-700">
          <div className="flex items-center gap-2 mb-4">
            <Award className="h-4 w-4 text-energy-500" />
            <h4 className="text-sm font-medium text-dark-900 dark:text-dark-50">
              Recent Achievements
            </h4>
          </div>
          <div className="flex gap-3">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.label}
                className="flex-1 p-3 rounded-xl bg-dark-50 dark:bg-dark-800/50 text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -2 }}
              >
                <span className="text-2xl">{achievement.icon}</span>
                <p className="text-xs text-dark-500 mt-1">{achievement.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Card>
    </FadeInUp>
  )
}

export default GoalsProgress

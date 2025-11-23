'use client'

import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/motion'
import { Scale, Moon, Brain, Activity, Droplets, Apple, Clock } from 'lucide-react'
import { formatTime } from '@/lib/utils'

const activities = [
  {
    id: 1,
    type: 'weight',
    icon: Scale,
    title: 'Weight logged',
    value: '75.2 kg',
    time: new Date(Date.now() - 1000 * 60 * 30),
    color: 'brand',
  },
  {
    id: 2,
    type: 'water',
    icon: Droplets,
    title: 'Water intake',
    value: '+500 ml',
    time: new Date(Date.now() - 1000 * 60 * 60),
    color: 'hydration',
  },
  {
    id: 3,
    type: 'mood',
    icon: Brain,
    title: 'Mood check-in',
    value: '😊 Good',
    time: new Date(Date.now() - 1000 * 60 * 120),
    color: 'energy',
  },
  {
    id: 4,
    type: 'activity',
    icon: Activity,
    title: 'Morning walk',
    value: '3,500 steps',
    time: new Date(Date.now() - 1000 * 60 * 180),
    color: 'brand',
  },
  {
    id: 5,
    type: 'sleep',
    icon: Moon,
    title: 'Sleep logged',
    value: '7.5 hours',
    time: new Date(Date.now() - 1000 * 60 * 480),
    color: 'calm',
  },
]

const colorMap: Record<string, string> = {
  brand: 'bg-brand-100 dark:bg-brand-900/30 text-brand-500',
  hydration: 'bg-hydration-100 dark:bg-hydration-900/30 text-hydration-500',
  energy: 'bg-energy-100 dark:bg-energy-900/30 text-energy-500',
  calm: 'bg-calm-100 dark:bg-calm-900/30 text-calm-500',
  cardio: 'bg-cardio-100 dark:bg-cardio-900/30 text-cardio-500',
}

export function ActivityFeed() {
  return (
    <FadeInUp>
      <Card variant="glass" padding="lg">
        <CardHeader className="mb-4">
          <div className="flex items-center justify-between">
            <CardTitle>Recent Activity</CardTitle>
            <motion.button
              className="text-sm text-brand-500 hover:text-brand-600 font-medium"
              whileHover={{ x: 4 }}
            >
              View all →
            </motion.button>
          </div>
        </CardHeader>

        <StaggerContainer className="space-y-3">
          {activities.map((activity) => (
            <StaggerItem key={activity.id}>
              <motion.div
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-dark-50 dark:hover:bg-dark-800/50 transition-colors cursor-pointer"
                whileHover={{ x: 4 }}
              >
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${colorMap[activity.color]}`}>
                  <activity.icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-dark-900 dark:text-dark-50 truncate">
                    {activity.title}
                  </p>
                  <p className="text-sm text-dark-500 dark:text-dark-400">
                    {activity.value}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-xs text-dark-400">
                  <Clock className="h-3 w-3" />
                  <span>{formatTime(activity.time)}</span>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Card>
    </FadeInUp>
  )
}

export default ActivityFeed

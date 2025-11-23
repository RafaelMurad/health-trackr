'use client'

import { motion } from 'framer-motion'
import { MetricCard } from '@/components/ui/card'
import { StaggerContainer, StaggerItem } from '@/components/ui/motion'
import { Scale, Moon, Brain, Activity, Droplets, Apple, Flame, Heart } from 'lucide-react'

const metrics = [
  {
    title: 'Weight',
    value: '75.2',
    unit: 'kg',
    icon: <Scale className="h-6 w-6" />,
    trend: { value: 2.5, isPositive: true },
    color: 'brand' as const,
    progress: 85,
  },
  {
    title: 'Sleep',
    value: '7.5',
    unit: 'hours',
    icon: <Moon className="h-6 w-6" />,
    trend: { value: 5, isPositive: true },
    color: 'calm' as const,
    progress: 94,
  },
  {
    title: 'Mood',
    value: '😊',
    unit: 'Good',
    icon: <Brain className="h-6 w-6" />,
    color: 'energy' as const,
  },
  {
    title: 'Steps',
    value: '8,432',
    unit: 'steps',
    icon: <Activity className="h-6 w-6" />,
    trend: { value: 12, isPositive: true },
    color: 'brand' as const,
    progress: 84,
  },
  {
    title: 'Water',
    value: '1,800',
    unit: 'ml',
    icon: <Droplets className="h-6 w-6" />,
    color: 'hydration' as const,
    progress: 90,
  },
  {
    title: 'Calories',
    value: '1,850',
    unit: 'kcal',
    icon: <Flame className="h-6 w-6" />,
    trend: { value: 8, isPositive: false },
    color: 'cardio' as const,
    progress: 78,
  },
]

export function MetricsOverview() {
  return (
    <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {metrics.map((metric, index) => (
        <StaggerItem key={metric.title}>
          <MetricCard
            title={metric.title}
            value={metric.value}
            unit={metric.unit}
            icon={metric.icon}
            trend={metric.trend}
            color={metric.color}
            progress={metric.progress}
          />
        </StaggerItem>
      ))}
    </StaggerContainer>
  )
}

export default MetricsOverview

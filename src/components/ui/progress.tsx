'use client'

import { forwardRef, HTMLAttributes } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  variant?: 'default' | 'gradient' | 'striped'
  size?: 'sm' | 'md' | 'lg'
  color?: 'brand' | 'energy' | 'calm' | 'hydration' | 'cardio'
  showValue?: boolean
  animated?: boolean
}

const sizeStyles = {
  sm: 'h-1.5',
  md: 'h-3',
  lg: 'h-5',
}

const colorStyles = {
  brand: 'bg-brand-500',
  energy: 'bg-energy-500',
  calm: 'bg-calm-500',
  hydration: 'bg-hydration-500',
  cardio: 'bg-cardio-500',
}

const gradientStyles = {
  brand: 'bg-gradient-to-r from-brand-400 to-brand-600',
  energy: 'bg-gradient-to-r from-energy-400 to-energy-600',
  calm: 'bg-gradient-to-r from-calm-400 to-calm-600',
  hydration: 'bg-gradient-to-r from-hydration-400 to-hydration-600',
  cardio: 'bg-gradient-to-r from-cardio-400 to-cardio-600',
}

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      className,
      value,
      max = 100,
      variant = 'default',
      size = 'md',
      color = 'brand',
      showValue = false,
      animated = true,
      ...props
    },
    ref
  ) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

    return (
      <div ref={ref} className={cn('w-full', className)} {...props}>
        <div
          className={cn(
            'relative w-full overflow-hidden rounded-full',
            'bg-dark-100 dark:bg-dark-800',
            sizeStyles[size]
          )}
        >
          <motion.div
            className={cn(
              'absolute left-0 top-0 h-full rounded-full',
              variant === 'gradient' ? gradientStyles[color] : colorStyles[color],
              variant === 'striped' && 'bg-stripes'
            )}
            initial={animated ? { width: 0 } : { width: `${percentage}%` }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          />
        </div>
        {showValue && (
          <div className="mt-1 flex justify-between text-sm text-dark-500">
            <span>{value}</span>
            <span>{max}</span>
          </div>
        )}
      </div>
    )
  }
)

Progress.displayName = 'Progress'

// Circular Progress
interface CircularProgressProps {
  value: number
  max?: number
  size?: number
  strokeWidth?: number
  color?: 'brand' | 'energy' | 'calm' | 'hydration' | 'cardio'
  showValue?: boolean
  label?: string
  animated?: boolean
}

const circleColorStyles = {
  brand: 'stroke-brand-500',
  energy: 'stroke-energy-500',
  calm: 'stroke-calm-500',
  hydration: 'stroke-hydration-500',
  cardio: 'stroke-cardio-500',
}

export function CircularProgress({
  value,
  max = 100,
  size = 120,
  strokeWidth = 8,
  color = 'brand',
  showValue = true,
  label,
  animated = true,
}: CircularProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-dark-100 dark:stroke-dark-800"
        />
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          className={circleColorStyles[color]}
          initial={animated ? { strokeDashoffset: circumference } : { strokeDashoffset: offset }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            strokeDasharray: circumference,
          }}
        />
      </svg>
      {showValue && (
        <div className="absolute flex flex-col items-center justify-center">
          <motion.span
            className="text-2xl font-bold text-dark-900 dark:text-dark-50"
            initial={animated ? { opacity: 0 } : { opacity: 1 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {Math.round(percentage)}%
          </motion.span>
          {label && (
            <span className="text-xs text-dark-500 dark:text-dark-400">
              {label}
            </span>
          )}
        </div>
      )}
    </div>
  )
}

// Water Progress - Specialized for water intake
interface WaterProgressProps {
  current: number
  goal: number
  size?: 'sm' | 'md' | 'lg'
}

const waterSizes = {
  sm: { height: 'h-32', width: 'w-20' },
  md: { height: 'h-48', width: 'w-28' },
  lg: { height: 'h-64', width: 'w-36' },
}

export function WaterProgress({ current, goal, size = 'md' }: WaterProgressProps) {
  const percentage = Math.min((current / goal) * 100, 100)

  return (
    <div className={cn('relative', waterSizes[size].width)}>
      {/* Glass container */}
      <div
        className={cn(
          'relative overflow-hidden rounded-2xl rounded-t-3xl',
          'border-2 border-hydration-200 dark:border-hydration-800',
          'bg-hydration-50 dark:bg-hydration-950/30',
          waterSizes[size].height,
          waterSizes[size].width
        )}
      >
        {/* Water fill */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-hydration-500 to-hydration-300"
          initial={{ height: 0 }}
          animate={{ height: `${percentage}%` }}
          transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Wave effect */}
          <div className="absolute -top-2 left-0 right-0 h-4">
            <svg
              viewBox="0 0 100 20"
              preserveAspectRatio="none"
              className="h-full w-full fill-hydration-300"
            >
              <motion.path
                d="M0 10 Q25 0 50 10 T100 10 V20 H0 Z"
                animate={{
                  d: [
                    'M0 10 Q25 0 50 10 T100 10 V20 H0 Z',
                    'M0 10 Q25 20 50 10 T100 10 V20 H0 Z',
                    'M0 10 Q25 0 50 10 T100 10 V20 H0 Z',
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </svg>
          </div>
        </motion.div>
      </div>
      {/* Labels */}
      <div className="mt-3 text-center">
        <p className="text-lg font-bold text-hydration-600 dark:text-hydration-400">
          {current} <span className="text-sm font-normal">ml</span>
        </p>
        <p className="text-xs text-dark-400">of {goal} ml</p>
      </div>
    </div>
  )
}

export default Progress

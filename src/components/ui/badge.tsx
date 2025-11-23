'use client'

import { forwardRef, HTMLAttributes, ReactNode } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'outline'
type BadgeSize = 'sm' | 'md' | 'lg'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: BadgeSize
  icon?: ReactNode
  animated?: boolean
  pulse?: boolean
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-dark-100 text-dark-700 dark:bg-dark-800 dark:text-dark-300',
  success: 'bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400',
  warning: 'bg-energy-100 text-energy-700 dark:bg-energy-900/30 dark:text-energy-400',
  danger: 'bg-cardio-100 text-cardio-700 dark:bg-cardio-900/30 dark:text-cardio-400',
  info: 'bg-hydration-100 text-hydration-700 dark:bg-hydration-900/30 dark:text-hydration-400',
  outline: 'bg-transparent border border-dark-300 dark:border-dark-600 text-dark-600 dark:text-dark-400',
}

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-xs',
  lg: 'px-3 py-1.5 text-sm',
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      variant = 'default',
      size = 'md',
      icon,
      animated = false,
      pulse = false,
      children,
      ...props
    },
    ref
  ) => {
    const baseClassName = cn(
      'inline-flex items-center gap-1 rounded-full font-medium',
      variantStyles[variant],
      sizeStyles[size],
      pulse && 'animate-pulse',
      className
    )

    if (animated) {
      return (
        <motion.span
          ref={ref}
          className={baseClassName}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 25 }}
        >
          {icon && <span className="flex-shrink-0">{icon}</span>}
          {children}
        </motion.span>
      )
    }

    return (
      <span ref={ref} className={baseClassName} {...props}>
        {icon && <span className="flex-shrink-0">{icon}</span>}
        {children}
      </span>
    )
  }
)

Badge.displayName = 'Badge'

// Status Badge with dot indicator
interface StatusBadgeProps extends Omit<BadgeProps, 'icon'> {
  status: 'online' | 'offline' | 'busy' | 'away'
}

const statusColors = {
  online: 'bg-brand-500',
  offline: 'bg-dark-400',
  busy: 'bg-cardio-500',
  away: 'bg-energy-500',
}

export function StatusBadge({ status, children, className, ...props }: StatusBadgeProps) {
  return (
    <Badge
      className={className}
      icon={
        <span className="relative flex h-2 w-2">
          <span
            className={cn(
              'absolute inline-flex h-full w-full rounded-full opacity-75',
              statusColors[status],
              status === 'online' && 'animate-ping'
            )}
          />
          <span
            className={cn(
              'relative inline-flex h-2 w-2 rounded-full',
              statusColors[status]
            )}
          />
        </span>
      }
      {...props}
    >
      {children}
    </Badge>
  )
}

// Achievement Badge
interface AchievementBadgeProps {
  name: string
  description: string
  icon: ReactNode
  unlocked?: boolean
  rarity?: 'common' | 'rare' | 'epic' | 'legendary'
}

const rarityStyles = {
  common: 'from-dark-400 to-dark-500',
  rare: 'from-hydration-400 to-hydration-600',
  epic: 'from-calm-400 to-calm-600',
  legendary: 'from-energy-400 via-cardio-500 to-calm-600',
}

export function AchievementBadge({
  name,
  description,
  icon,
  unlocked = false,
  rarity = 'common',
}: AchievementBadgeProps) {
  return (
    <motion.div
      className={cn(
        'relative flex flex-col items-center p-4 rounded-2xl',
        'border border-dark-200 dark:border-dark-700',
        !unlocked && 'opacity-40 grayscale'
      )}
      whileHover={unlocked ? { scale: 1.05, y: -4 } : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <div
        className={cn(
          'flex h-16 w-16 items-center justify-center rounded-full',
          'bg-gradient-to-br',
          rarityStyles[rarity],
          unlocked && 'shadow-lg'
        )}
      >
        <span className="text-2xl text-white">{icon}</span>
      </div>
      <h4 className="mt-3 text-sm font-semibold text-dark-900 dark:text-dark-50">
        {name}
      </h4>
      <p className="mt-1 text-xs text-dark-500 dark:text-dark-400 text-center">
        {description}
      </p>
      {unlocked && (
        <Badge variant="success" size="sm" className="mt-2">
          Unlocked
        </Badge>
      )}
    </motion.div>
  )
}

export default Badge

'use client'

import { forwardRef, HTMLAttributes, ReactNode } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

interface CardProps extends HTMLMotionProps<'div'> {
  variant?: 'default' | 'glass' | 'gradient' | 'outline'
  hover?: boolean
  glow?: 'brand' | 'energy' | 'calm' | 'hydration' | 'cardio' | null
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const variantStyles = {
  default: cn(
    'bg-white dark:bg-dark-800',
    'border border-dark-200 dark:border-dark-700',
    'shadow-sm'
  ),
  glass: cn(
    'bg-white/70 dark:bg-dark-800/70',
    'backdrop-blur-xl',
    'border border-white/20 dark:border-dark-700/50',
    'shadow-glass dark:shadow-glass-dark'
  ),
  gradient: cn(
    'bg-gradient-to-br from-brand-500/10 via-hydration-500/10 to-calm-500/10',
    'dark:from-brand-500/20 dark:via-hydration-500/20 dark:to-calm-500/20',
    'border border-brand-200/50 dark:border-brand-700/50'
  ),
  outline: cn(
    'bg-transparent',
    'border-2 border-dark-200 dark:border-dark-700'
  ),
}

const glowStyles = {
  brand: 'hover:shadow-glow',
  energy: 'hover:shadow-glow-energy',
  calm: 'hover:shadow-glow-calm',
  hydration: 'hover:shadow-glow-hydration',
  cardio: 'hover:shadow-[0_0_30px_-5px_rgba(239,68,68,0.4)]',
}

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = 'default',
      hover = false,
      glow = null,
      padding = 'md',
      children,
      ...props
    },
    ref
  ) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          'rounded-2xl',
          variantStyles[variant],
          paddingStyles[padding],
          hover && 'transition-all duration-300 hover:scale-[1.02]',
          glow && glowStyles[glow],
          className
        )}
        whileHover={hover ? { y: -4 } : undefined}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)

Card.displayName = 'Card'

// Card Header
interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex flex-col space-y-1.5', className)}
      {...props}
    />
  )
)

CardHeader.displayName = 'CardHeader'

// Card Title
interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {}

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        'text-lg font-semibold text-dark-900 dark:text-dark-50',
        className
      )}
      {...props}
    />
  )
)

CardTitle.displayName = 'CardTitle'

// Card Description
interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}

export const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn('text-sm text-dark-500 dark:text-dark-400', className)}
      {...props}
    />
  )
)

CardDescription.displayName = 'CardDescription'

// Card Content
interface CardContentProps extends HTMLAttributes<HTMLDivElement> {}

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('', className)} {...props} />
  )
)

CardContent.displayName = 'CardContent'

// Card Footer
interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex items-center pt-4', className)}
      {...props}
    />
  )
)

CardFooter.displayName = 'CardFooter'

// Metric Card - Specialized card for displaying metrics
interface MetricCardProps extends Omit<CardProps, 'children'> {
  title: string
  value: string | number
  unit?: string
  icon?: ReactNode
  trend?: { value: number; isPositive: boolean }
  color?: 'brand' | 'energy' | 'calm' | 'hydration' | 'cardio'
  progress?: number
}

const colorStyles = {
  brand: 'text-brand-500',
  energy: 'text-energy-500',
  calm: 'text-calm-500',
  hydration: 'text-hydration-500',
  cardio: 'text-cardio-500',
}

const bgColorStyles = {
  brand: 'bg-brand-500/10',
  energy: 'bg-energy-500/10',
  calm: 'bg-calm-500/10',
  hydration: 'bg-hydration-500/10',
  cardio: 'bg-cardio-500/10',
}

const progressColorStyles = {
  brand: 'bg-brand-500',
  energy: 'bg-energy-500',
  calm: 'bg-calm-500',
  hydration: 'bg-hydration-500',
  cardio: 'bg-cardio-500',
}

export function MetricCard({
  title,
  value,
  unit,
  icon,
  trend,
  color = 'brand',
  progress,
  className,
  ...props
}: MetricCardProps) {
  return (
    <Card
      variant="glass"
      hover
      glow={color}
      className={cn('relative overflow-hidden', className)}
      {...props}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-dark-500 dark:text-dark-400">
            {title}
          </p>
          <div className="mt-2 flex items-baseline gap-1">
            <span className={cn('text-3xl font-bold', colorStyles[color])}>
              {value}
            </span>
            {unit && (
              <span className="text-sm text-dark-400 dark:text-dark-500">
                {unit}
              </span>
            )}
          </div>
          {trend && (
            <div
              className={cn(
                'mt-2 flex items-center gap-1 text-sm',
                trend.isPositive ? 'text-brand-500' : 'text-cardio-500'
              )}
            >
              <span>{trend.isPositive ? '↑' : '↓'}</span>
              <span>{Math.abs(trend.value)}%</span>
              <span className="text-dark-400">vs last week</span>
            </div>
          )}
        </div>
        {icon && (
          <div
            className={cn(
              'flex h-12 w-12 items-center justify-center rounded-xl',
              bgColorStyles[color]
            )}
          >
            <div className={colorStyles[color]}>{icon}</div>
          </div>
        )}
      </div>
      {progress !== undefined && (
        <div className="mt-4">
          <div className="progress-bar">
            <motion.div
              className={cn('progress-bar-fill', progressColorStyles[color])}
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            />
          </div>
          <p className="mt-1 text-xs text-dark-400">
            {progress}% of daily goal
          </p>
        </div>
      )}
    </Card>
  )
}

export default Card

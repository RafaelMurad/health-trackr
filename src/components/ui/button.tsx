'use client'

import { forwardRef, ButtonHTMLAttributes, ReactNode } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl' | 'icon'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  children?: ReactNode
  fullWidth?: boolean
  glow?: boolean
}

const variants: Record<ButtonVariant, string> = {
  primary: cn(
    'bg-brand-500 text-white',
    'hover:bg-brand-600 active:bg-brand-700',
    'shadow-glow-sm hover:shadow-glow',
    'focus:ring-brand-500'
  ),
  secondary: cn(
    'bg-dark-100 dark:bg-dark-800',
    'text-dark-700 dark:text-dark-200',
    'hover:bg-dark-200 dark:hover:bg-dark-700',
    'focus:ring-dark-400'
  ),
  ghost: cn(
    'text-dark-600 dark:text-dark-300',
    'hover:bg-dark-100 dark:hover:bg-dark-800',
    'focus:ring-dark-400'
  ),
  outline: cn(
    'border-2 border-brand-500 text-brand-600 dark:text-brand-400',
    'hover:bg-brand-50 dark:hover:bg-brand-900/20',
    'focus:ring-brand-500'
  ),
  danger: cn(
    'bg-cardio-500 text-white',
    'hover:bg-cardio-600 active:bg-cardio-700',
    'focus:ring-cardio-500'
  ),
}

const sizes: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-sm rounded-lg',
  md: 'px-4 py-2 text-sm rounded-xl',
  lg: 'px-6 py-3 text-base rounded-xl',
  xl: 'px-8 py-4 text-lg rounded-2xl',
  icon: 'p-2.5 rounded-xl',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      fullWidth = false,
      glow = false,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <motion.button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2',
          'font-medium transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-offset-2',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          variants[variant],
          sizes[size],
          fullWidth && 'w-full',
          glow && variant === 'primary' && 'animate-pulse-glow',
          className
        )}
        disabled={disabled || isLoading}
        whileHover={{ scale: disabled || isLoading ? 1 : 1.02 }}
        whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : leftIcon ? (
          leftIcon
        ) : null}
        {children}
        {rightIcon && !isLoading && rightIcon}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'

// Icon button variant
interface IconButtonProps extends Omit<ButtonProps, 'leftIcon' | 'rightIcon' | 'children'> {
  icon: ReactNode
  'aria-label': string
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, className, ...props }, ref) => {
    return (
      <Button ref={ref} size="icon" className={className} {...props}>
        {icon}
      </Button>
    )
  }
)

IconButton.displayName = 'IconButton'

export default Button

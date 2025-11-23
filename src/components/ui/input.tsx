'use client'

import { forwardRef, InputHTMLAttributes, ReactNode, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Eye, EyeOff } from 'lucide-react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  variant?: 'default' | 'filled' | 'outline'
}

const variantStyles = {
  default: cn(
    'bg-white dark:bg-dark-800',
    'border border-dark-200 dark:border-dark-700',
    'focus:border-brand-500 dark:focus:border-brand-500'
  ),
  filled: cn(
    'bg-dark-100 dark:bg-dark-800',
    'border border-transparent',
    'focus:bg-white dark:focus:bg-dark-700',
    'focus:border-brand-500'
  ),
  outline: cn(
    'bg-transparent',
    'border-2 border-dark-300 dark:border-dark-600',
    'focus:border-brand-500'
  ),
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = 'text',
      label,
      error,
      hint,
      leftIcon,
      rightIcon,
      variant = 'default',
      disabled,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false)
    const isPassword = type === 'password'

    return (
      <div className="w-full">
        {label && (
          <label className="mb-2 block text-sm font-medium text-dark-700 dark:text-dark-300">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
              <span className="text-dark-400">{leftIcon}</span>
            </div>
          )}
          <input
            ref={ref}
            type={isPassword && showPassword ? 'text' : type}
            disabled={disabled}
            className={cn(
              'w-full rounded-xl px-4 py-3',
              'text-dark-900 dark:text-dark-100',
              'placeholder:text-dark-400',
              'focus:outline-none focus:ring-2 focus:ring-brand-500/20',
              'transition-all duration-200',
              'disabled:cursor-not-allowed disabled:opacity-50',
              variantStyles[variant],
              leftIcon && 'pl-11',
              (rightIcon || isPassword) && 'pr-11',
              error && 'border-cardio-500 focus:border-cardio-500 focus:ring-cardio-500/20',
              className
            )}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 flex items-center pr-4 text-dark-400 hover:text-dark-600 dark:hover:text-dark-300"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          )}
          {rightIcon && !isPassword && (
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
              <span className="text-dark-400">{rightIcon}</span>
            </div>
          )}
        </div>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 text-sm text-cardio-500"
          >
            {error}
          </motion.p>
        )}
        {hint && !error && (
          <p className="mt-2 text-sm text-dark-400">{hint}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

// Textarea component
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  hint?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, hint, disabled, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="mb-2 block text-sm font-medium text-dark-700 dark:text-dark-300">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          disabled={disabled}
          className={cn(
            'w-full rounded-xl px-4 py-3 min-h-[120px] resize-none',
            'bg-white dark:bg-dark-800',
            'border border-dark-200 dark:border-dark-700',
            'text-dark-900 dark:text-dark-100',
            'placeholder:text-dark-400',
            'focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500',
            'transition-all duration-200',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-cardio-500 focus:border-cardio-500 focus:ring-cardio-500/20',
            className
          )}
          {...props}
        />
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 text-sm text-cardio-500"
          >
            {error}
          </motion.p>
        )}
        {hint && !error && (
          <p className="mt-2 text-sm text-dark-400">{hint}</p>
        )}
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'

export default Input

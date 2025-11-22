'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { signOut } from 'next-auth/react'
import { cn } from '@/lib/utils'
import {
  Heart,
  LayoutDashboard,
  Scale,
  Moon,
  Brain,
  Activity,
  Droplets,
  Apple,
  Target,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react'

const mainLinks = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/weight', icon: Scale, label: 'Weight' },
  { href: '/dashboard/sleep', icon: Moon, label: 'Sleep' },
  { href: '/dashboard/mood', icon: Brain, label: 'Mood' },
  { href: '/dashboard/activity', icon: Activity, label: 'Activity' },
  { href: '/dashboard/hydration', icon: Droplets, label: 'Hydration' },
  { href: '/dashboard/nutrition', icon: Apple, label: 'Nutrition' },
  { href: '/dashboard/goals', icon: Target, label: 'Goals' },
]

const bottomLinks = [
  { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
]

export function Sidebar() {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <motion.aside
      className={cn(
        'fixed left-0 top-0 bottom-0 z-40',
        'bg-white dark:bg-dark-900',
        'border-r border-dark-200 dark:border-dark-800',
        'flex flex-col',
        'transition-all duration-300'
      )}
      animate={{ width: isCollapsed ? 80 : 260 }}
    >
      {/* Logo */}
      <div className="p-4 border-b border-dark-200 dark:border-dark-800">
        <Link href="/dashboard" className="flex items-center gap-3">
          <motion.div
            className="h-10 w-10 rounded-xl bg-gradient-to-br from-brand-500 to-hydration-500 flex items-center justify-center shadow-glow-sm flex-shrink-0"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <Heart className="h-5 w-5 text-white" />
          </motion.div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                className="text-lg font-bold text-dark-900 dark:text-dark-50"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
              >
                Health<span className="text-brand-500">Trackr</span>
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Main navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {mainLinks.map((link) => {
          const isActive = pathname === link.href
          return (
            <Link key={link.href} href={link.href}>
              <motion.div
                className={cn(
                  'flex items-center gap-3 px-3 py-3 rounded-xl',
                  'transition-all duration-200',
                  isActive
                    ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400'
                    : 'text-dark-600 dark:text-dark-400 hover:bg-dark-50 dark:hover:bg-dark-800'
                )}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <link.icon className={cn('h-5 w-5 flex-shrink-0', isActive && 'text-brand-500')} />
                <AnimatePresence>
                  {!isCollapsed && (
                    <motion.span
                      className="font-medium"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                    >
                      {link.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {isActive && !isCollapsed && (
                  <motion.div
                    className="ml-auto"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    <div className="h-2 w-2 rounded-full bg-brand-500" />
                  </motion.div>
                )}
              </motion.div>
            </Link>
          )
        })}
      </nav>

      {/* AI Insights banner */}
      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            className="mx-4 mb-4 p-4 rounded-xl bg-gradient-to-br from-brand-500/10 to-calm-500/10 border border-brand-200 dark:border-brand-800"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-brand-500" />
              <span className="text-sm font-semibold text-dark-900 dark:text-dark-50">
                AI Insights
              </span>
            </div>
            <p className="text-xs text-dark-600 dark:text-dark-400 mb-3">
              Get personalized health recommendations
            </p>
            <Link
              href="/dashboard/insights"
              className="text-xs font-medium text-brand-500 hover:text-brand-600"
            >
              View Insights →
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom navigation */}
      <div className="p-4 border-t border-dark-200 dark:border-dark-800 space-y-2">
        {bottomLinks.map((link) => {
          const isActive = pathname === link.href
          return (
            <Link key={link.href} href={link.href}>
              <motion.div
                className={cn(
                  'flex items-center gap-3 px-3 py-3 rounded-xl',
                  'transition-all duration-200',
                  isActive
                    ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400'
                    : 'text-dark-600 dark:text-dark-400 hover:bg-dark-50 dark:hover:bg-dark-800'
                )}
                whileHover={{ x: 4 }}
              >
                <link.icon className="h-5 w-5 flex-shrink-0" />
                <AnimatePresence>
                  {!isCollapsed && (
                    <motion.span
                      className="font-medium"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {link.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          )
        })}

        <motion.button
          onClick={() => signOut({ callbackUrl: '/' })}
          className={cn(
            'flex items-center gap-3 px-3 py-3 rounded-xl w-full',
            'text-dark-600 dark:text-dark-400',
            'hover:bg-cardio-50 dark:hover:bg-cardio-900/20',
            'hover:text-cardio-600 dark:hover:text-cardio-400',
            'transition-all duration-200'
          )}
          whileHover={{ x: 4 }}
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                className="font-medium"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                Sign Out
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Collapse button */}
      <motion.button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={cn(
          'absolute -right-3 top-20',
          'h-6 w-6 rounded-full',
          'bg-white dark:bg-dark-800',
          'border border-dark-200 dark:border-dark-700',
          'flex items-center justify-center',
          'text-dark-500 hover:text-brand-500',
          'shadow-sm transition-colors'
        )}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isCollapsed ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <ChevronLeft className="h-4 w-4" />
        )}
      </motion.button>
    </motion.aside>
  )
}

export default Sidebar

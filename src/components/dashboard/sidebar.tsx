'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { signOut } from 'next-auth/react'
import { cn } from '@/lib/utils'
import { projectConfig } from '@/config/project.config'
import {
  LayoutDashboard,
  BarChart3,
  Users,
  FileText,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap,
} from 'lucide-react'

// Icon mapping for dynamic icons from config
const iconMap: Record<string, typeof LayoutDashboard> = {
  LayoutDashboard,
  BarChart3,
  Users,
  FileText,
  Settings,
  Zap,
}

const mainLinks = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/analytics', icon: BarChart3, label: 'Analytics' },
  { href: '/dashboard/users', icon: Users, label: 'Users' },
  { href: '/dashboard/reports', icon: FileText, label: 'Reports' },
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
            className="h-10 w-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center shadow-glow-sm flex-shrink-0"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <span className="text-xl text-white">{projectConfig.logo.icon}</span>
          </motion.div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                className="text-lg font-bold text-dark-900 dark:text-dark-50"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
              >
                {projectConfig.logo.text}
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

      {/* Pro upgrade banner */}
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
                Pro Features
              </span>
            </div>
            <p className="text-xs text-dark-600 dark:text-dark-400 mb-3">
              Unlock advanced analytics and more
            </p>
            <Link
              href="/dashboard/upgrade"
              className="text-xs font-medium text-brand-500 hover:text-brand-600"
            >
              Upgrade Now →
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
            'hover:bg-red-50 dark:hover:bg-red-900/20',
            'hover:text-red-600 dark:hover:text-red-400',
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

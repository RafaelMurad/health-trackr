'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useSession } from 'next-auth/react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import {
  Bell,
  Search,
  Plus,
  Moon,
  Sun,
  User,
  ChevronDown,
} from 'lucide-react'
import { getGreeting } from '@/lib/utils'

interface HeaderProps {
  onAddClick?: () => void
}

export function Header({ onAddClick }: HeaderProps) {
  const { data: session } = useSession()
  const { theme, setTheme } = useTheme()
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const greeting = getGreeting()
  const firstName = session?.user?.name?.split(' ')[0] || 'there'

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-dark-900/80 backdrop-blur-xl border-b border-dark-200 dark:border-dark-800">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Left side - Greeting */}
        <div>
          <motion.h1
            className="text-xl font-bold text-dark-900 dark:text-dark-50"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {greeting}, {firstName}!
          </motion.h1>
          <p className="text-sm text-dark-500 dark:text-dark-400">
            Let's check on your health today
          </p>
        </div>

        {/* Right side - Actions */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <motion.button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="h-10 w-10 rounded-xl bg-dark-100 dark:bg-dark-800 flex items-center justify-center text-dark-600 dark:text-dark-300 hover:text-brand-500 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Search className="h-5 w-5" />
          </motion.button>

          {/* Notifications */}
          <motion.button
            className="relative h-10 w-10 rounded-xl bg-dark-100 dark:bg-dark-800 flex items-center justify-center text-dark-600 dark:text-dark-300 hover:text-brand-500 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-cardio-500" />
          </motion.button>

          {/* Theme toggle */}
          <motion.button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="h-10 w-10 rounded-xl bg-dark-100 dark:bg-dark-800 flex items-center justify-center text-dark-600 dark:text-dark-300 hover:text-brand-500 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </motion.button>

          {/* Add button */}
          <Button
            size="md"
            onClick={onAddClick}
            leftIcon={<Plus className="h-5 w-5" />}
          >
            Add Entry
          </Button>

          {/* User menu */}
          <motion.button
            className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
            whileHover={{ scale: 1.02 }}
          >
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-400 to-hydration-500 flex items-center justify-center">
              {session?.user?.image ? (
                <img
                  src={session.user.image}
                  alt=""
                  className="h-8 w-8 rounded-full"
                />
              ) : (
                <User className="h-4 w-4 text-white" />
              )}
            </div>
            <ChevronDown className="h-4 w-4 text-dark-400" />
          </motion.button>
        </div>
      </div>
    </header>
  )
}

export default Header

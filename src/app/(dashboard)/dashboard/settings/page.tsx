'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from 'next-themes'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/motion'
import {
  User,
  Bell,
  Moon,
  Sun,
  Monitor,
  Scale,
  Target,
  Droplets,
  Activity,
  Lock,
  Download,
  Trash2,
  Save,
  Check,
} from 'lucide-react'

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <FadeInUp>
        <h1 className="text-2xl font-bold text-dark-900 dark:text-dark-50">
          Settings
        </h1>
        <p className="text-dark-500 dark:text-dark-400">
          Manage your account settings and preferences
        </p>
      </FadeInUp>

      {/* Profile settings */}
      <FadeInUp delay={0.1}>
        <Card variant="glass" padding="lg">
          <CardHeader className="mb-6">
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-brand-500" />
              <CardTitle>Profile</CardTitle>
            </div>
          </CardHeader>

          <div className="space-y-6">
            <div className="flex items-center gap-6">
              <motion.div
                className="h-20 w-20 rounded-full bg-gradient-to-br from-brand-400 to-hydration-500 flex items-center justify-center text-white text-2xl font-bold cursor-pointer"
                whileHover={{ scale: 1.05 }}
              >
                JD
              </motion.div>
              <div>
                <Button variant="secondary" size="sm">
                  Change Avatar
                </Button>
                <p className="text-xs text-dark-400 mt-2">
                  JPG, PNG or GIF. Max 2MB.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Full Name" placeholder="John Doe" defaultValue="John Doe" />
              <Input label="Email" type="email" placeholder="john@example.com" defaultValue="john@example.com" />
              <Input label="Date of Birth" type="date" defaultValue="1990-01-15" />
              <div>
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                  Gender
                </label>
                <select className="input-field">
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                  <option>Prefer not to say</option>
                </select>
              </div>
            </div>
          </div>
        </Card>
      </FadeInUp>

      {/* Health goals */}
      <FadeInUp delay={0.2}>
        <Card variant="glass" padding="lg">
          <CardHeader className="mb-6">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-brand-500" />
              <CardTitle>Health Goals</CardTitle>
            </div>
          </CardHeader>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                <Scale className="h-4 w-4 inline mr-2" />
                Target Weight (kg)
              </label>
              <Input type="number" placeholder="70" defaultValue="70" />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                <Activity className="h-4 w-4 inline mr-2" />
                Daily Steps Goal
              </label>
              <Input type="number" placeholder="10000" defaultValue="10000" />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                <Droplets className="h-4 w-4 inline mr-2" />
                Daily Water Goal (ml)
              </label>
              <Input type="number" placeholder="2000" defaultValue="2000" />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                <Moon className="h-4 w-4 inline mr-2" />
                Sleep Goal (hours)
              </label>
              <Input type="number" placeholder="8" defaultValue="8" />
            </div>
          </div>
        </Card>
      </FadeInUp>

      {/* Appearance */}
      <FadeInUp delay={0.3}>
        <Card variant="glass" padding="lg">
          <CardHeader className="mb-6">
            <div className="flex items-center gap-2">
              <Sun className="h-5 w-5 text-brand-500" />
              <CardTitle>Appearance</CardTitle>
            </div>
          </CardHeader>

          <div>
            <p className="text-sm text-dark-500 mb-4">Choose your preferred theme</p>
            <div className="flex gap-4">
              {[
                { value: 'light', label: 'Light', icon: Sun },
                { value: 'dark', label: 'Dark', icon: Moon },
                { value: 'system', label: 'System', icon: Monitor },
              ].map((option) => (
                <motion.button
                  key={option.value}
                  onClick={() => setTheme(option.value)}
                  className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                    theme === option.value
                      ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                      : 'border-dark-200 dark:border-dark-700 hover:border-dark-300'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <option.icon className={`h-6 w-6 mx-auto mb-2 ${
                    theme === option.value ? 'text-brand-500' : 'text-dark-400'
                  }`} />
                  <p className={`text-sm font-medium ${
                    theme === option.value ? 'text-brand-600 dark:text-brand-400' : 'text-dark-600 dark:text-dark-400'
                  }`}>
                    {option.label}
                  </p>
                </motion.button>
              ))}
            </div>
          </div>
        </Card>
      </FadeInUp>

      {/* Notifications */}
      <FadeInUp delay={0.4}>
        <Card variant="glass" padding="lg">
          <CardHeader className="mb-6">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-brand-500" />
              <CardTitle>Notifications</CardTitle>
            </div>
          </CardHeader>

          <div className="space-y-4">
            {[
              { label: 'Daily reminders', description: 'Get reminded to log your data' },
              { label: 'Goal achievements', description: 'Celebrate when you reach your goals' },
              { label: 'Weekly reports', description: 'Receive weekly health summaries' },
              { label: 'AI insights', description: 'Get notified about new insights' },
            ].map((item, index) => (
              <div
                key={item.label}
                className="flex items-center justify-between p-4 rounded-xl bg-dark-50 dark:bg-dark-800/50"
              >
                <div>
                  <p className="font-medium text-dark-900 dark:text-dark-50">
                    {item.label}
                  </p>
                  <p className="text-sm text-dark-500">{item.description}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-dark-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-500/20 rounded-full peer dark:bg-dark-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
                </label>
              </div>
            ))}
          </div>
        </Card>
      </FadeInUp>

      {/* Data & Privacy */}
      <FadeInUp delay={0.5}>
        <Card variant="glass" padding="lg">
          <CardHeader className="mb-6">
            <div className="flex items-center gap-2">
              <Lock className="h-5 w-5 text-brand-500" />
              <CardTitle>Data & Privacy</CardTitle>
            </div>
          </CardHeader>

          <div className="space-y-4">
            <motion.button
              className="w-full flex items-center justify-between p-4 rounded-xl bg-dark-50 dark:bg-dark-800/50 hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
              whileHover={{ x: 4 }}
            >
              <div className="flex items-center gap-3">
                <Download className="h-5 w-5 text-hydration-500" />
                <div className="text-left">
                  <p className="font-medium text-dark-900 dark:text-dark-50">
                    Export Data
                  </p>
                  <p className="text-sm text-dark-500">Download all your health data</p>
                </div>
              </div>
              <span className="text-dark-400">→</span>
            </motion.button>

            <motion.button
              className="w-full flex items-center justify-between p-4 rounded-xl bg-dark-50 dark:bg-dark-800/50 hover:bg-cardio-50 dark:hover:bg-cardio-900/20 transition-colors group"
              whileHover={{ x: 4 }}
            >
              <div className="flex items-center gap-3">
                <Trash2 className="h-5 w-5 text-cardio-500" />
                <div className="text-left">
                  <p className="font-medium text-dark-900 dark:text-dark-50 group-hover:text-cardio-500">
                    Delete Account
                  </p>
                  <p className="text-sm text-dark-500">Permanently delete your account</p>
                </div>
              </div>
              <span className="text-dark-400">→</span>
            </motion.button>
          </div>
        </Card>
      </FadeInUp>

      {/* Save button */}
      <FadeInUp delay={0.6}>
        <div className="flex justify-end">
          <Button
            size="lg"
            onClick={handleSave}
            isLoading={isSaving}
            leftIcon={saved ? <Check className="h-5 w-5" /> : <Save className="h-5 w-5" />}
            className={saved ? 'bg-brand-600' : ''}
          >
            {saved ? 'Saved!' : 'Save Changes'}
          </Button>
        </div>
      </FadeInUp>
    </div>
  )
}

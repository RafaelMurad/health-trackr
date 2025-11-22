'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { FadeInUp } from '@/components/ui/motion'
import { Heart, Mail, Lock, User, ArrowRight, Check, Sparkles } from 'lucide-react'

const features = [
  'Track weight, sleep, mood & more',
  'AI-powered health insights',
  'Beautiful visualizations',
  'Sync with fitness devices',
]

export default function RegisterPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      setIsLoading(false)
      return
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters')
      setIsLoading(false)
      return
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Registration failed')
        return
      }

      router.push('/login?registered=true')
    } catch (err) {
      setError('Something went wrong')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 hero-gradient">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="blob-1 h-[500px] w-[500px] -right-[200px] top-[20%]"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -50, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="blob-3 h-[400px] w-[400px] left-[10%] bottom-[20%]"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, 30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative w-full max-w-5xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left side - Features */}
        <FadeInUp className="hidden lg:block">
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-bold text-dark-900 dark:text-dark-50 mb-4">
                Start your{' '}
                <span className="gradient-text">health journey</span>
              </h1>
              <p className="text-xl text-dark-600 dark:text-dark-300">
                Join thousands of users transforming their wellness with HealthTrackr.
              </p>
            </div>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <div className="h-8 w-8 rounded-lg bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center">
                    <Check className="h-5 w-5 text-brand-500" />
                  </div>
                  <span className="text-dark-700 dark:text-dark-300">{feature}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className="h-10 w-10 rounded-full border-2 border-white dark:border-dark-900 bg-gradient-to-br from-brand-400 to-hydration-500"
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                  />
                ))}
              </div>
              <p className="text-sm text-dark-500">
                <span className="font-semibold text-dark-900 dark:text-dark-50">50,000+</span>{' '}
                happy users
              </p>
            </div>
          </div>
        </FadeInUp>

        {/* Right side - Form */}
        <FadeInUp delay={0.2}>
          <Card variant="glass" padding="lg" className="backdrop-blur-2xl">
            {/* Logo */}
            <div className="text-center mb-8 lg:hidden">
              <Link href="/" className="inline-flex items-center gap-2 mb-4">
                <motion.div
                  className="h-12 w-12 rounded-xl bg-gradient-to-br from-brand-500 to-hydration-500 flex items-center justify-center shadow-glow-sm"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Heart className="h-6 w-6 text-white" />
                </motion.div>
              </Link>
            </div>

            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-dark-900 dark:text-dark-50 mb-2">
                Create your account
              </h2>
              <p className="text-dark-500 dark:text-dark-400">
                Free 14-day trial, no credit card required
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="text"
                name="name"
                label="Full Name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                leftIcon={<User className="h-5 w-5" />}
                required
              />

              <Input
                type="email"
                name="email"
                label="Email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                leftIcon={<Mail className="h-5 w-5" />}
                required
              />

              <Input
                type="password"
                name="password"
                label="Password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                leftIcon={<Lock className="h-5 w-5" />}
                hint="At least 8 characters"
                required
              />

              <Input
                type="password"
                name="confirmPassword"
                label="Confirm Password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                leftIcon={<Lock className="h-5 w-5" />}
                required
              />

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-cardio-500 text-center"
                >
                  {error}
                </motion.p>
              )}

              <div className="flex items-start gap-2 text-sm">
                <input
                  type="checkbox"
                  id="terms"
                  className="mt-1 h-4 w-4 rounded border-dark-300 text-brand-500 focus:ring-brand-500"
                  required
                />
                <label htmlFor="terms" className="text-dark-600 dark:text-dark-400">
                  I agree to the{' '}
                  <Link href="/terms" className="text-brand-500 hover:text-brand-600">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link href="/privacy" className="text-brand-500 hover:text-brand-600">
                    Privacy Policy
                  </Link>
                </label>
              </div>

              <Button
                type="submit"
                fullWidth
                size="lg"
                isLoading={isLoading}
                rightIcon={<ArrowRight className="h-5 w-5" />}
              >
                Create Account
              </Button>
            </form>

            {/* Sign in link */}
            <p className="mt-6 text-center text-sm text-dark-500 dark:text-dark-400">
              Already have an account?{' '}
              <Link
                href="/login"
                className="text-brand-500 hover:text-brand-600 font-medium"
              >
                Sign in
              </Link>
            </p>
          </Card>
        </FadeInUp>
      </div>
    </div>
  )
}

'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { FadeInUp, StaggerContainer, StaggerItem, HoverLift } from '@/components/ui/motion'
import {
  Scale,
  Moon,
  Brain,
  Activity,
  Droplets,
  Apple,
  Target,
  TrendingUp,
  Sparkles,
  Zap,
  Shield,
  Smartphone,
} from 'lucide-react'

const features = [
  {
    icon: Scale,
    title: 'Weight Tracking',
    description: 'Track your weight journey with beautiful visualizations and trend analysis. Set goals and watch your progress over time.',
    color: 'brand',
    gradient: 'from-brand-500 to-brand-600',
  },
  {
    icon: Moon,
    title: 'Sleep Analysis',
    description: 'Monitor your sleep patterns, quality, and duration. Get AI-powered insights to improve your rest.',
    color: 'calm',
    gradient: 'from-calm-500 to-calm-600',
  },
  {
    icon: Brain,
    title: 'Mood Tracking',
    description: 'Log your daily mood and emotions. Understand patterns and correlations with your lifestyle.',
    color: 'energy',
    gradient: 'from-energy-500 to-energy-600',
  },
  {
    icon: Activity,
    title: 'Activity Monitor',
    description: 'Track steps, workouts, and active minutes. Connect with your favorite fitness devices.',
    color: 'brand',
    gradient: 'from-brand-400 to-hydration-500',
  },
  {
    icon: Droplets,
    title: 'Hydration Tracker',
    description: 'Stay hydrated with smart reminders and beautiful progress visualization.',
    color: 'hydration',
    gradient: 'from-hydration-500 to-hydration-600',
  },
  {
    icon: Apple,
    title: 'Nutrition Logging',
    description: 'Log meals, track calories, and monitor macros with our intuitive food diary.',
    color: 'cardio',
    gradient: 'from-cardio-500 to-energy-500',
  },
]

const additionalFeatures = [
  { icon: Target, title: 'Smart Goals', description: 'AI-powered goal recommendations' },
  { icon: TrendingUp, title: 'Trend Analysis', description: 'Visualize your progress over time' },
  { icon: Sparkles, title: 'AI Insights', description: 'Personalized health recommendations' },
  { icon: Zap, title: 'Quick Actions', description: 'Log data in seconds' },
  { icon: Shield, title: 'Privacy First', description: 'Your data stays private' },
  { icon: Smartphone, title: 'Cross Platform', description: 'Access anywhere, anytime' },
]

export function Features() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-50/50 to-transparent dark:via-brand-950/20" />

      <div className="relative container-app">
        {/* Section header */}
        <FadeInUp className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            className="inline-block px-4 py-2 mb-6 text-sm font-medium text-brand-600 dark:text-brand-400 bg-brand-100 dark:bg-brand-900/30 rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            Comprehensive Health Tracking
          </motion.span>
          <h2 className="text-4xl sm:text-5xl font-bold text-dark-900 dark:text-dark-50 mb-6">
            Everything you need to{' '}
            <span className="gradient-text">transform your health</span>
          </h2>
          <p className="text-xl text-dark-600 dark:text-dark-300">
            Six powerful tracking modules, one unified experience. Get the complete picture of your wellness journey.
          </p>
        </FadeInUp>

        {/* Main features grid */}
        <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-20">
          {features.map((feature, index) => (
            <StaggerItem key={feature.title}>
              <HoverLift>
                <Card
                  variant="glass"
                  padding="lg"
                  className="h-full group cursor-pointer"
                >
                  <motion.div
                    className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} mb-6 shadow-lg`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                  >
                    <feature.icon className="h-7 w-7 text-white" />
                  </motion.div>

                  <h3 className="text-xl font-bold text-dark-900 dark:text-dark-50 mb-3 group-hover:text-brand-500 transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-dark-600 dark:text-dark-400 leading-relaxed">
                    {feature.description}
                  </p>

                  <motion.div
                    className="mt-6 flex items-center text-brand-500 font-medium"
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                  >
                    Learn more
                    <svg
                      className="ml-2 h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </motion.div>
                </Card>
              </HoverLift>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Additional features */}
        <FadeInUp>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="flex flex-col items-center p-6 text-center rounded-2xl bg-white/50 dark:bg-dark-800/50 backdrop-blur-sm border border-dark-100 dark:border-dark-700"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
              >
                <div className="h-12 w-12 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-brand-500" />
                </div>
                <h4 className="font-semibold text-dark-900 dark:text-dark-50 mb-1">
                  {feature.title}
                </h4>
                <p className="text-sm text-dark-500 dark:text-dark-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </FadeInUp>
      </div>
    </section>
  )
}

export default Features

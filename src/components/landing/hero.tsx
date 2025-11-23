'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FadeInUp, Float, StaggerContainer, StaggerItem } from '@/components/ui/motion'
import { Sparkles, ArrowRight, Play, Zap, Shield, BarChart3, Code } from 'lucide-react'
import { projectConfig } from '@/config/project.config'

const previewMetrics = [
  { icon: Zap, label: 'Performance', value: '99', unit: '%', color: 'brand' },
  { icon: Shield, label: 'Security', value: 'A+', unit: '', color: 'calm' },
  { icon: BarChart3, label: 'Uptime', value: '99.9', unit: '%', color: 'energy' },
  { icon: Code, label: 'Coverage', value: '95', unit: '%', color: 'info' },
]

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 300])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])

  const springY = useSpring(y, { stiffness: 100, damping: 30 })

  const { hero } = projectConfig.content
  const highlightedTitle = hero.title.replace(
    hero.titleHighlight,
    `</span><br /><span class="gradient-text-animated">${hero.titleHighlight}</span><span>`
  )

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden hero-gradient"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient orbs */}
        <motion.div
          className="blob-1 h-[600px] w-[600px] -left-[200px] top-[100px]"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="blob-2 h-[500px] w-[500px] right-[100px] top-[200px]"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -30, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="blob-3 h-[400px] w-[400px] left-[40%] bottom-[100px]"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 20, 0],
            y: [0, -40, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <motion.div
        style={{ y: springY, opacity, scale }}
        className="relative z-10 container-app pt-32 pb-20"
      >
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left content */}
          <StaggerContainer className="space-y-8">
            <StaggerItem>
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20"
                whileHover={{ scale: 1.05 }}
              >
                <Sparkles className="h-4 w-4 text-brand-500" />
                <span className="text-sm font-medium text-brand-600 dark:text-brand-400">
                  {projectConfig.tagline}
                </span>
              </motion.div>
            </StaggerItem>

            <StaggerItem>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="text-dark-900 dark:text-dark-50">{hero.title.split(hero.titleHighlight)[0]}</span>
                <br />
                <span className="gradient-text-animated">{hero.titleHighlight}</span>
              </h1>
            </StaggerItem>

            <StaggerItem>
              <p className="text-xl text-dark-600 dark:text-dark-300 max-w-lg leading-relaxed">
                {hero.subtitle}
              </p>
            </StaggerItem>

            <StaggerItem>
              <div className="flex flex-wrap gap-4">
                <Link href={hero.cta.primary.href}>
                  <Button size="xl" glow rightIcon={<ArrowRight className="h-5 w-5" />}>
                    {hero.cta.primary.text}
                  </Button>
                </Link>
                <Link href={hero.cta.secondary.href}>
                  <Button variant="ghost" size="xl" leftIcon={<Play className="h-5 w-5" />}>
                    {hero.cta.secondary.text}
                  </Button>
                </Link>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="flex items-center gap-8 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <motion.div
                      key={i}
                      className="h-10 w-10 rounded-full border-2 border-white dark:border-dark-900 bg-gradient-to-br from-brand-400 to-brand-600"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    />
                  ))}
                </div>
                <div>
                  <p className="text-sm font-semibold text-dark-900 dark:text-dark-50">
                    Trusted by thousands
                  </p>
                  <p className="text-sm text-dark-500">
                    of developers worldwide
                  </p>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>

          {/* Right content - Floating cards */}
          <div className="relative h-[600px] hidden lg:block">
            {/* Main dashboard preview */}
            <Float duration={6} y={15}>
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px]"
                initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="glass-card p-6 shadow-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center">
                      <Zap className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-dark-500">Dashboard</p>
                      <p className="text-lg font-bold text-dark-900 dark:text-dark-50">Overview</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {previewMetrics.map((metric, i) => (
                      <motion.div
                        key={metric.label}
                        className="flex items-center justify-between p-3 rounded-xl bg-dark-50 dark:bg-dark-800/50"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`h-8 w-8 rounded-lg flex items-center justify-center bg-${metric.color}-100 dark:bg-${metric.color}-900/30`}>
                            <metric.icon className={`h-4 w-4 text-${metric.color}-500`} />
                          </div>
                          <span className="text-sm text-dark-600 dark:text-dark-300">{metric.label}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-bold text-dark-900 dark:text-dark-50">{metric.value}</span>
                          <span className="text-xs text-dark-400 ml-1">{metric.unit}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Float>

            {/* Floating mini cards */}
            <Float duration={8} y={20}>
              <motion.div
                className="absolute top-10 left-0 glass-card p-4 shadow-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-brand-500 flex items-center justify-center">
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-dark-500">Performance</p>
                    <p className="text-sm font-bold text-brand-500">+23% faster</p>
                  </div>
                </div>
              </motion.div>
            </Float>

            <Float duration={7} y={18}>
              <motion.div
                className="absolute bottom-20 right-0 glass-card p-4 shadow-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-calm-500 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-dark-500">Security</p>
                    <p className="text-sm font-bold text-dark-900 dark:text-dark-50">Enterprise grade</p>
                  </div>
                </div>
              </motion.div>
            </Float>

            <Float duration={9} y={12}>
              <motion.div
                className="absolute top-20 right-10 glass-card p-4 shadow-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-energy-500 flex items-center justify-center">
                    <BarChart3 className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-dark-500">Analytics</p>
                    <p className="text-sm font-bold text-energy-500">Real-time</p>
                  </div>
                </div>
              </motion.div>
            </Float>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2 text-dark-400">
          <span className="text-xs uppercase tracking-wider">Scroll to explore</span>
          <div className="h-10 w-6 rounded-full border-2 border-dark-300 dark:border-dark-600 flex items-start justify-center p-1">
            <motion.div
              className="h-2 w-1.5 rounded-full bg-brand-500"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero

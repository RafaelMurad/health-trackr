'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FadeInUp } from '@/components/ui/motion'
import { ArrowRight, Sparkles } from 'lucide-react'

export function CTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-950" />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-600/20 via-transparent to-calm-600/20" />

      {/* Animated grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* Floating orbs */}
      <motion.div
        className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-1/4 bottom-1/4 h-48 w-48 rounded-full bg-calm-500/20 blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative container-app">
        <FadeInUp className="text-center max-w-4xl mx-auto">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-brand-500/10 border border-brand-500/20"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="h-4 w-4 text-brand-400" />
            <span className="text-sm font-medium text-brand-400">
              Start your journey today
            </span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to transform your{' '}
            <span className="gradient-text">health journey?</span>
          </h2>

          <p className="text-xl text-dark-300 mb-10 max-w-2xl mx-auto">
            Join over 50,000 users who have taken control of their wellness.
            Start your free trial today — no credit card required.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <Button
                size="xl"
                className="min-w-[200px]"
                rightIcon={<ArrowRight className="h-5 w-5" />}
              >
                Get Started Free
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="xl" className="min-w-[200px] border-white/20 text-white hover:bg-white/10">
                Sign In
              </Button>
            </Link>
          </div>

          <p className="mt-6 text-sm text-dark-400">
            Free 14-day trial · No credit card required · Cancel anytime
          </p>
        </FadeInUp>
      </div>
    </section>
  )
}

export default CTA

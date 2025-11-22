'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { FadeInUp } from '@/components/ui/motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Fitness Enthusiast',
    image: '/avatars/sarah.jpg',
    rating: 5,
    text: "HealthTrackr completely transformed how I approach my wellness. The AI insights helped me understand patterns I never noticed before. Lost 20 lbs in 3 months!",
  },
  {
    id: 2,
    name: 'Michael Roberts',
    role: 'Marathon Runner',
    image: '/avatars/michael.jpg',
    rating: 5,
    text: "The sleep tracking feature is incredible. I finally understand why some days I feel more energized than others. My performance has improved significantly.",
  },
  {
    id: 3,
    name: 'Emily Watson',
    role: 'Working Professional',
    image: '/avatars/emily.jpg',
    rating: 5,
    text: "As someone with a busy schedule, the quick logging features are a lifesaver. I can track everything in seconds. The hydration reminders have been game-changing.",
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'Health Coach',
    image: '/avatars/david.jpg',
    rating: 5,
    text: "I recommend HealthTrackr to all my clients. The comprehensive tracking and beautiful visualizations make it easy to stay motivated and see progress.",
  },
  {
    id: 5,
    name: 'Jessica Taylor',
    role: 'Yoga Instructor',
    image: '/avatars/jessica.jpg',
    rating: 5,
    text: "The mood tracking feature has helped me understand the mind-body connection better. I love how it correlates with sleep and activity data.",
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const nextTestimonial = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 5000)
    return () => clearInterval(timer)
  }, [])

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
    }),
  }

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-calm-50/30 to-transparent dark:via-calm-950/10" />

      <div className="relative container-app">
        {/* Section header */}
        <FadeInUp className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            className="inline-block px-4 py-2 mb-6 text-sm font-medium text-calm-600 dark:text-calm-400 bg-calm-100 dark:bg-calm-900/30 rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            Loved by thousands
          </motion.span>
          <h2 className="text-4xl sm:text-5xl font-bold text-dark-900 dark:text-dark-50 mb-6">
            Real stories from{' '}
            <span className="text-calm-500">real people</span>
          </h2>
          <p className="text-xl text-dark-600 dark:text-dark-300">
            Join thousands of users who have transformed their health journey with HealthTrackr.
          </p>
        </FadeInUp>

        {/* Testimonial carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation buttons */}
          <motion.button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-16 z-10 h-12 w-12 rounded-full bg-white dark:bg-dark-800 shadow-lg flex items-center justify-center text-dark-600 dark:text-dark-300 hover:text-brand-500"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft className="h-6 w-6" />
          </motion.button>

          <motion.button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-16 z-10 h-12 w-12 rounded-full bg-white dark:bg-dark-800 shadow-lg flex items-center justify-center text-dark-600 dark:text-dark-300 hover:text-brand-500"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight className="h-6 w-6" />
          </motion.button>

          {/* Testimonial card */}
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              >
                <Card variant="glass" padding="lg" className="text-center">
                  <Quote className="h-12 w-12 text-calm-300 dark:text-calm-700 mx-auto mb-6" />

                  <p className="text-xl sm:text-2xl text-dark-700 dark:text-dark-200 mb-8 leading-relaxed">
                    "{testimonials[currentIndex].text}"
                  </p>

                  <div className="flex items-center justify-center gap-1 mb-4">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-energy-400 text-energy-400" />
                    ))}
                  </div>

                  <div className="flex items-center justify-center gap-4">
                    <div className="h-14 w-14 rounded-full bg-gradient-to-br from-brand-400 to-calm-500 flex items-center justify-center text-white font-bold text-xl">
                      {testimonials[currentIndex].name.charAt(0)}
                    </div>
                    <div className="text-left">
                      <h4 className="font-semibold text-dark-900 dark:text-dark-50">
                        {testimonials[currentIndex].name}
                      </h4>
                      <p className="text-sm text-dark-500 dark:text-dark-400">
                        {testimonials[currentIndex].role}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1)
                  setCurrentIndex(index)
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-calm-500'
                    : 'w-2 bg-dark-300 dark:bg-dark-600 hover:bg-dark-400'
                }`}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

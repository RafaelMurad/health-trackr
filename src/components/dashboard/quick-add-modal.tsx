'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  X,
  Scale,
  Moon,
  Brain,
  Activity,
  Droplets,
  Apple,
  Check,
} from 'lucide-react'

const quickActions = [
  { id: 'weight', icon: Scale, label: 'Weight', color: 'brand', unit: 'kg' },
  { id: 'sleep', icon: Moon, label: 'Sleep', color: 'calm', unit: 'hours' },
  { id: 'mood', icon: Brain, label: 'Mood', color: 'energy', unit: '' },
  { id: 'steps', icon: Activity, label: 'Steps', color: 'brand', unit: 'steps' },
  { id: 'water', icon: Droplets, label: 'Water', color: 'hydration', unit: 'ml' },
  { id: 'calories', icon: Apple, label: 'Calories', color: 'cardio', unit: 'kcal' },
]

const moodOptions = [
  { value: 1, emoji: '😢', label: 'Very Bad' },
  { value: 2, emoji: '😕', label: 'Bad' },
  { value: 3, emoji: '😐', label: 'Neutral' },
  { value: 4, emoji: '😊', label: 'Good' },
  { value: 5, emoji: '😄', label: 'Excellent' },
]

interface QuickAddModalProps {
  isOpen: boolean
  onClose: () => void
}

export function QuickAddModal({ isOpen, onClose }: QuickAddModalProps) {
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [value, setValue] = useState('')
  const [moodValue, setMoodValue] = useState<number | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async () => {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setSuccess(true)
    setTimeout(() => {
      setSuccess(false)
      setSelectedType(null)
      setValue('')
      setMoodValue(null)
      onClose()
    }, 1500)
  }

  const selectedAction = quickActions.find((a) => a.id === selectedType)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50 bg-dark-950/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Card variant="glass" padding="lg" className="w-full max-w-md backdrop-blur-2xl">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-dark-900 dark:text-dark-50">
                    {selectedType ? `Log ${selectedAction?.label}` : 'Quick Add'}
                  </h2>
                  <motion.button
                    onClick={onClose}
                    className="h-8 w-8 rounded-lg bg-dark-100 dark:bg-dark-800 flex items-center justify-center text-dark-500 hover:text-dark-700"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="h-5 w-5" />
                  </motion.button>
                </div>

                {/* Success state */}
                <AnimatePresence>
                  {success && (
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center bg-white/90 dark:bg-dark-800/90 rounded-2xl z-10"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                        className="flex flex-col items-center"
                      >
                        <div className="h-16 w-16 rounded-full bg-brand-500 flex items-center justify-center mb-4">
                          <Check className="h-8 w-8 text-white" />
                        </div>
                        <p className="text-lg font-semibold text-dark-900 dark:text-dark-50">
                          Logged successfully!
                        </p>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Content */}
                {!selectedType ? (
                  /* Quick action selection */
                  <div className="grid grid-cols-3 gap-3">
                    {quickActions.map((action, index) => (
                      <motion.button
                        key={action.id}
                        onClick={() => setSelectedType(action.id)}
                        className={`flex flex-col items-center p-4 rounded-xl border border-dark-200 dark:border-dark-700 hover:border-${action.color}-500 transition-colors`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.05, y: -4 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className={`h-12 w-12 rounded-xl bg-${action.color}-100 dark:bg-${action.color}-900/30 flex items-center justify-center mb-2`}>
                          <action.icon className={`h-6 w-6 text-${action.color}-500`} />
                        </div>
                        <span className="text-sm font-medium text-dark-700 dark:text-dark-300">
                          {action.label}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                ) : (
                  /* Input form */
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                  >
                    {selectedType === 'mood' ? (
                      /* Mood selection */
                      <div>
                        <p className="text-sm text-dark-500 dark:text-dark-400 mb-4">
                          How are you feeling?
                        </p>
                        <div className="flex justify-between">
                          {moodOptions.map((mood) => (
                            <motion.button
                              key={mood.value}
                              onClick={() => setMoodValue(mood.value)}
                              className={`flex flex-col items-center p-3 rounded-xl transition-all ${
                                moodValue === mood.value
                                  ? 'bg-energy-100 dark:bg-energy-900/30 ring-2 ring-energy-500'
                                  : 'hover:bg-dark-100 dark:hover:bg-dark-800'
                              }`}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <span className="text-2xl mb-1">{mood.emoji}</span>
                              <span className="text-xs text-dark-500">{mood.label}</span>
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      /* Number input */
                      <Input
                        type="number"
                        label={selectedAction?.label}
                        placeholder={`Enter ${selectedAction?.label?.toLowerCase()}`}
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        rightIcon={
                          <span className="text-dark-400">{selectedAction?.unit}</span>
                        }
                        autoFocus
                      />
                    )}

                    {/* Actions */}
                    <div className="flex gap-3">
                      <Button
                        variant="secondary"
                        fullWidth
                        onClick={() => {
                          setSelectedType(null)
                          setValue('')
                          setMoodValue(null)
                        }}
                      >
                        Back
                      </Button>
                      <Button
                        fullWidth
                        onClick={handleSubmit}
                        isLoading={isSubmitting}
                        disabled={selectedType === 'mood' ? !moodValue : !value}
                      >
                        Save
                      </Button>
                    </div>
                  </motion.div>
                )}
              </Card>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default QuickAddModal

'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/input'
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/motion'
import { Brain, Sparkles, Calendar, TrendingUp, Heart, Zap, Sun, Moon } from 'lucide-react'

const moodOptions = [
  { value: 1, emoji: '😢', label: 'Very Bad', color: 'cardio' },
  { value: 2, emoji: '😕', label: 'Bad', color: 'energy' },
  { value: 3, emoji: '😐', label: 'Neutral', color: 'dark' },
  { value: 4, emoji: '😊', label: 'Good', color: 'brand' },
  { value: 5, emoji: '😄', label: 'Excellent', color: 'brand' },
]

const energyOptions = [
  { value: 1, label: 'Very Low', icon: '🪫' },
  { value: 2, label: 'Low', icon: '🔋' },
  { value: 3, label: 'Moderate', icon: '⚡' },
  { value: 4, label: 'High', icon: '🔥' },
  { value: 5, label: 'Very High', icon: '💪' },
]

const emotionTags = [
  'Happy', 'Calm', 'Anxious', 'Stressed', 'Grateful', 'Motivated',
  'Tired', 'Excited', 'Sad', 'Focused', 'Peaceful', 'Frustrated',
]

const weeklyMoods = [
  { day: 'Mon', mood: 4, energy: 4 },
  { day: 'Tue', mood: 3, energy: 3 },
  { day: 'Wed', mood: 4, energy: 4 },
  { day: 'Thu', mood: 5, energy: 5 },
  { day: 'Fri', mood: 4, energy: 4 },
  { day: 'Sat', mood: 5, energy: 5 },
  { day: 'Sun', mood: 4, energy: 4 },
]

const recentEntries = [
  { date: 'Today', time: '08:30', mood: 4, energy: 4, emotions: ['Happy', 'Motivated'], note: 'Feeling great after morning workout!' },
  { date: 'Yesterday', time: '21:00', mood: 3, energy: 2, emotions: ['Tired', 'Calm'], note: 'Long day at work, but relaxed now.' },
  { date: 'Mar 3', time: '12:00', mood: 5, energy: 5, emotions: ['Excited', 'Grateful'], note: 'Got promoted at work!' },
]

export default function MoodPage() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null)
  const [selectedEnergy, setSelectedEnergy] = useState<number | null>(null)
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([])
  const [note, setNote] = useState('')
  const [showLogForm, setShowLogForm] = useState(false)

  const toggleEmotion = (emotion: string) => {
    setSelectedEmotions((prev) =>
      prev.includes(emotion)
        ? prev.filter((e) => e !== emotion)
        : [...prev, emotion]
    )
  }

  const getMoodEmoji = (mood: number) => moodOptions.find((m) => m.value === mood)?.emoji || '😐'

  return (
    <div className="space-y-6">
      {/* Header */}
      <FadeInUp className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-dark-900 dark:text-dark-50">
            Mood Tracking
          </h1>
          <p className="text-dark-500 dark:text-dark-400">
            Track your emotional well-being and discover patterns
          </p>
        </div>
        <Button
          leftIcon={<Brain className="h-5 w-5" />}
          onClick={() => setShowLogForm(!showLogForm)}
        >
          {showLogForm ? 'Cancel' : 'Log Mood'}
        </Button>
      </FadeInUp>

      {/* Log form */}
      <AnimatePresence>
        {showLogForm && (
          <FadeInUp>
            <Card variant="gradient" padding="lg">
              <h3 className="font-semibold text-dark-900 dark:text-dark-50 mb-6">
                How are you feeling?
              </h3>

              {/* Mood selection */}
              <div className="mb-8">
                <p className="text-sm text-dark-500 mb-4">Select your mood</p>
                <div className="flex justify-between max-w-md mx-auto">
                  {moodOptions.map((mood) => (
                    <motion.button
                      key={mood.value}
                      onClick={() => setSelectedMood(mood.value)}
                      className={`flex flex-col items-center p-4 rounded-xl transition-all ${
                        selectedMood === mood.value
                          ? 'bg-brand-100 dark:bg-brand-900/30 ring-2 ring-brand-500 scale-110'
                          : 'hover:bg-dark-100 dark:hover:bg-dark-800'
                      }`}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span className="text-4xl mb-2">{mood.emoji}</span>
                      <span className="text-xs text-dark-500">{mood.label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Energy level */}
              <div className="mb-8">
                <p className="text-sm text-dark-500 mb-4">Energy level</p>
                <div className="flex gap-3">
                  {energyOptions.map((energy) => (
                    <motion.button
                      key={energy.value}
                      onClick={() => setSelectedEnergy(energy.value)}
                      className={`flex-1 p-3 rounded-xl text-center transition-all ${
                        selectedEnergy === energy.value
                          ? 'bg-energy-100 dark:bg-energy-900/30 ring-2 ring-energy-500'
                          : 'bg-dark-100 dark:bg-dark-800 hover:bg-dark-200 dark:hover:bg-dark-700'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="text-2xl">{energy.icon}</span>
                      <p className="text-xs text-dark-500 mt-1">{energy.label}</p>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Emotion tags */}
              <div className="mb-8">
                <p className="text-sm text-dark-500 mb-4">What emotions are you experiencing?</p>
                <div className="flex flex-wrap gap-2">
                  {emotionTags.map((emotion) => (
                    <motion.button
                      key={emotion}
                      onClick={() => toggleEmotion(emotion)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedEmotions.includes(emotion)
                          ? 'bg-brand-500 text-white'
                          : 'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400 hover:bg-dark-200'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {emotion}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Note */}
              <div className="mb-6">
                <Textarea
                  label="Add a note (optional)"
                  placeholder="What's on your mind?"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>

              {/* Submit */}
              <div className="flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setShowLogForm(false)}>
                  Cancel
                </Button>
                <Button disabled={!selectedMood}>Save Entry</Button>
              </div>
            </Card>
          </FadeInUp>
        )}
      </AnimatePresence>

      {/* Stats */}
      <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StaggerItem>
          <Card variant="glass" padding="md" hover glow="brand">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center">
                <span className="text-2xl">😊</span>
              </div>
              <div>
                <p className="text-sm text-dark-500">Today's Mood</p>
                <p className="text-xl font-bold text-dark-900 dark:text-dark-50">
                  Good
                </p>
              </div>
            </div>
          </Card>
        </StaggerItem>
        <StaggerItem>
          <Card variant="glass" padding="md" hover glow="energy">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-energy-100 dark:bg-energy-900/30 flex items-center justify-center">
                <Zap className="h-6 w-6 text-energy-500" />
              </div>
              <div>
                <p className="text-sm text-dark-500">Energy Level</p>
                <p className="text-xl font-bold text-dark-900 dark:text-dark-50">
                  High
                </p>
              </div>
            </div>
          </Card>
        </StaggerItem>
        <StaggerItem>
          <Card variant="glass" padding="md" hover>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-calm-100 dark:bg-calm-900/30 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-calm-500" />
              </div>
              <div>
                <p className="text-sm text-dark-500">Weekly Avg</p>
                <p className="text-xl font-bold text-dark-900 dark:text-dark-50">
                  4.1 / 5
                </p>
              </div>
            </div>
          </Card>
        </StaggerItem>
        <StaggerItem>
          <Card variant="glass" padding="md" hover>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-hydration-100 dark:bg-hydration-900/30 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-hydration-500" />
              </div>
              <div>
                <p className="text-sm text-dark-500">Check-in Streak</p>
                <p className="text-xl font-bold text-dark-900 dark:text-dark-50">
                  7 days 🔥
                </p>
              </div>
            </div>
          </Card>
        </StaggerItem>
      </StaggerContainer>

      {/* Weekly overview and AI insights */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Weekly mood chart */}
        <FadeInUp>
          <Card variant="glass" padding="lg">
            <CardHeader className="mb-6">
              <CardTitle>Weekly Mood Pattern</CardTitle>
            </CardHeader>

            <div className="flex items-end justify-between gap-2 h-40">
              {weeklyMoods.map((day, index) => {
                const isToday = index === weeklyMoods.length - 1
                return (
                  <motion.div
                    key={day.day}
                    className="flex-1 flex flex-col items-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <motion.div
                      className={`w-full max-w-[40px] rounded-xl ${
                        isToday ? 'bg-brand-500' : 'bg-brand-300'
                      }`}
                      style={{ height: `${day.mood * 20}%` }}
                      initial={{ height: 0 }}
                      animate={{ height: `${day.mood * 20}%` }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    />
                    <span className="text-2xl mt-2">{getMoodEmoji(day.mood)}</span>
                    <p className={`text-xs ${isToday ? 'text-brand-500 font-medium' : 'text-dark-500'}`}>
                      {day.day}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </Card>
        </FadeInUp>

        {/* AI insights */}
        <FadeInUp>
          <Card variant="gradient" padding="lg">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-brand-500" />
              <h3 className="font-semibold text-dark-900 dark:text-dark-50">
                AI Insights
              </h3>
            </div>

            <div className="space-y-4">
              <motion.div
                className="p-4 rounded-xl bg-white/50 dark:bg-dark-800/50"
                whileHover={{ x: 4 }}
              >
                <div className="flex items-start gap-3">
                  <Sun className="h-5 w-5 text-energy-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-dark-900 dark:text-dark-50">
                      Morning Energy Peak
                    </p>
                    <p className="text-sm text-dark-600 dark:text-dark-400">
                      Your mood tends to be highest between 8-10 AM. Consider scheduling important tasks during this time.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="p-4 rounded-xl bg-white/50 dark:bg-dark-800/50"
                whileHover={{ x: 4 }}
              >
                <div className="flex items-start gap-3">
                  <Heart className="h-5 w-5 text-cardio-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-dark-900 dark:text-dark-50">
                      Exercise Correlation
                    </p>
                    <p className="text-sm text-dark-600 dark:text-dark-400">
                      Days with exercise show 25% higher mood scores. Keep up the great work!
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="p-4 rounded-xl bg-white/50 dark:bg-dark-800/50"
                whileHover={{ x: 4 }}
              >
                <div className="flex items-start gap-3">
                  <Moon className="h-5 w-5 text-calm-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-dark-900 dark:text-dark-50">
                      Sleep Impact
                    </p>
                    <p className="text-sm text-dark-600 dark:text-dark-400">
                      Getting 7+ hours of sleep improves your next-day mood by 15%.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </Card>
        </FadeInUp>
      </div>

      {/* Recent entries */}
      <FadeInUp>
        <Card variant="glass" padding="lg">
          <CardHeader className="mb-4">
            <CardTitle>Recent Entries</CardTitle>
          </CardHeader>

          <div className="space-y-4">
            {recentEntries.map((entry, index) => (
              <motion.div
                key={index}
                className="p-4 rounded-xl bg-dark-50 dark:bg-dark-800/50 hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors cursor-pointer"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 4 }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{getMoodEmoji(entry.mood)}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-dark-900 dark:text-dark-50">
                          {entry.date}
                        </p>
                        <span className="text-xs text-dark-400">{entry.time}</span>
                      </div>
                      <p className="text-sm text-dark-600 dark:text-dark-400 mt-1">
                        {entry.note}
                      </p>
                      <div className="flex gap-2 mt-2">
                        {entry.emotions.map((emotion) => (
                          <span
                            key={emotion}
                            className="px-2 py-0.5 rounded-full text-xs bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400"
                          >
                            {emotion}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-dark-500">Energy</p>
                    <p className="font-medium text-energy-500">{entry.energy}/5</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </FadeInUp>
    </div>
  )
}

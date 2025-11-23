import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function formatTime(date: Date | string): string {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatDateTime(date: Date | string): string {
  return `${formatDate(date)} at ${formatTime(date)}`
}

export function calculateBMI(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10
}

export function getBMICategory(bmi: number): { label: string; color: string } {
  if (bmi < 18.5) return { label: 'Underweight', color: 'text-hydration-500' }
  if (bmi < 25) return { label: 'Normal', color: 'text-brand-500' }
  if (bmi < 30) return { label: 'Overweight', color: 'text-energy-500' }
  return { label: 'Obese', color: 'text-cardio-500' }
}

export function calculateCaloriesBurned(
  activityType: string,
  durationMinutes: number,
  weightKg: number
): number {
  // MET values for different activities
  const metValues: Record<string, number> = {
    walking: 3.5,
    running: 9.8,
    cycling: 7.5,
    swimming: 8.0,
    yoga: 2.5,
    strength: 6.0,
    hiit: 12.0,
    default: 5.0,
  }

  const met = metValues[activityType] || metValues.default
  return Math.round((met * weightKg * durationMinutes) / 60)
}

export function getSleepQualityLabel(quality: number): { label: string; color: string } {
  const labels: Record<number, { label: string; color: string }> = {
    1: { label: 'Poor', color: 'text-cardio-500' },
    2: { label: 'Fair', color: 'text-energy-500' },
    3: { label: 'Good', color: 'text-brand-400' },
    4: { label: 'Great', color: 'text-brand-500' },
    5: { label: 'Excellent', color: 'text-brand-600' },
  }
  return labels[quality] || labels[3]
}

export function getMoodLabel(mood: number): { label: string; emoji: string; color: string } {
  const moods: Record<number, { label: string; emoji: string; color: string }> = {
    1: { label: 'Very Bad', emoji: '😢', color: 'text-cardio-500' },
    2: { label: 'Bad', emoji: '😕', color: 'text-energy-500' },
    3: { label: 'Neutral', emoji: '😐', color: 'text-dark-400' },
    4: { label: 'Good', emoji: '😊', color: 'text-brand-400' },
    5: { label: 'Excellent', emoji: '😄', color: 'text-brand-500' },
  }
  return moods[mood] || moods[3]
}

export function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export function calculateStreak(dates: Date[]): number {
  if (dates.length === 0) return 0

  const sortedDates = dates
    .map(d => new Date(d).setHours(0, 0, 0, 0))
    .sort((a, b) => b - a)

  let streak = 1
  const today = new Date().setHours(0, 0, 0, 0)
  const yesterday = today - 86400000

  // Check if most recent entry is today or yesterday
  if (sortedDates[0] !== today && sortedDates[0] !== yesterday) {
    return 0
  }

  for (let i = 1; i < sortedDates.length; i++) {
    const diff = sortedDates[i - 1] - sortedDates[i]
    if (diff === 86400000) {
      streak++
    } else {
      break
    }
  }

  return streak
}

export function getWeekDays(): string[] {
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
}

export function getProgressColor(percentage: number): string {
  if (percentage < 30) return 'bg-cardio-500'
  if (percentage < 60) return 'bg-energy-500'
  if (percentage < 90) return 'bg-brand-400'
  return 'bg-brand-500'
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15)
}

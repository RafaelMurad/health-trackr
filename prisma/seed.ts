import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create demo user
  const hashedPassword = await hash('password123', 12)

  const user = await prisma.user.upsert({
    where: { email: 'demo@healthtrackr.app' },
    update: {},
    create: {
      email: 'demo@healthtrackr.app',
      name: 'Demo User',
      password: hashedPassword,
    },
  })

  console.log('👤 Created user:', user.email)

  // Create user preferences
  await prisma.userPreferences.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
      targetWeight: 70,
      height: 175,
      dailyWaterGoal: 2000,
      dailyStepsGoal: 10000,
      sleepGoalHours: 8,
    },
  })

  // Create sample weight entries
  const weightEntries = [
    { value: 78.5, date: new Date('2024-01-01') },
    { value: 78.2, date: new Date('2024-01-08') },
    { value: 77.8, date: new Date('2024-01-15') },
    { value: 77.5, date: new Date('2024-01-22') },
    { value: 77.0, date: new Date('2024-01-29') },
    { value: 76.5, date: new Date('2024-02-05') },
    { value: 76.2, date: new Date('2024-02-12') },
    { value: 75.8, date: new Date('2024-02-19') },
    { value: 75.5, date: new Date('2024-02-26') },
    { value: 75.2, date: new Date('2024-03-05') },
  ]

  for (const entry of weightEntries) {
    await prisma.weight.create({
      data: {
        userId: user.id,
        value: entry.value,
        date: entry.date,
      },
    })
  }

  console.log('⚖️ Created weight entries')

  // Create sample sleep entries
  const sleepEntries = [
    { startTime: new Date('2024-03-04T22:30:00'), endTime: new Date('2024-03-05T06:00:00'), quality: 4, deepSleep: 108, lightSleep: 240, remSleep: 102 },
    { startTime: new Date('2024-03-03T23:00:00'), endTime: new Date('2024-03-04T06:30:00'), quality: 3, deepSleep: 90, lightSleep: 260, remSleep: 100 },
    { startTime: new Date('2024-03-02T22:00:00'), endTime: new Date('2024-03-03T06:30:00'), quality: 5, deepSleep: 120, lightSleep: 270, remSleep: 120 },
  ]

  for (const entry of sleepEntries) {
    await prisma.sleep.create({
      data: {
        userId: user.id,
        ...entry,
      },
    })
  }

  console.log('😴 Created sleep entries')

  // Create sample mood entries
  const moodEntries = [
    { value: 4, energy: 4, stress: 2, emotions: JSON.stringify(['Happy', 'Motivated']), note: 'Great morning!' },
    { value: 3, energy: 3, stress: 3, emotions: JSON.stringify(['Tired', 'Calm']), note: 'Long day at work' },
    { value: 5, energy: 5, stress: 1, emotions: JSON.stringify(['Excited', 'Grateful']), note: 'Amazing news!' },
  ]

  for (const entry of moodEntries) {
    await prisma.mood.create({
      data: {
        userId: user.id,
        ...entry,
      },
    })
  }

  console.log('🧠 Created mood entries')

  // Create sample goals
  const goals = [
    { type: 'weight', title: 'Lose 5 kg', target: 5, current: 3.2, unit: 'kg' },
    { type: 'steps', title: 'Walk 10k steps daily', target: 10000, current: 8432, unit: 'steps' },
    { type: 'sleep', title: 'Sleep 8 hours', target: 8, current: 7.5, unit: 'hours' },
  ]

  for (const goal of goals) {
    await prisma.goal.create({
      data: {
        userId: user.id,
        ...goal,
      },
    })
  }

  console.log('🎯 Created goals')

  // Create sample achievements
  const achievements = [
    { type: 'streak', name: '7-Day Streak', description: 'Logged data for 7 consecutive days', icon: '🔥' },
    { type: 'milestone', name: 'First 5kg Lost', description: 'Lost your first 5kg', icon: '🏆' },
    { type: 'challenge', name: 'Sleep Master', description: 'Achieved 8+ hours sleep for a week', icon: '🌙' },
  ]

  for (const achievement of achievements) {
    await prisma.achievement.create({
      data: {
        userId: user.id,
        ...achievement,
      },
    })
  }

  console.log('🏅 Created achievements')

  console.log('✅ Seeding complete!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create demo user
  const hashedPassword = await hash('password123', 12)

  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      email: 'demo@example.com',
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
      theme: 'system',
      emailNotifications: true,
      pushNotifications: false,
      language: 'en',
      timezone: 'UTC',
    },
  })

  console.log('⚙️ Created user preferences')

  // Add your custom seed data here
  // Example:
  // await prisma.post.create({
  //   data: {
  //     title: 'Welcome Post',
  //     content: 'This is a sample post.',
  //     published: true,
  //     authorId: user.id,
  //   },
  // })

  console.log('✅ Seeding complete!')
  console.log('')
  console.log('📧 Demo credentials:')
  console.log('   Email: demo@example.com')
  console.log('   Password: password123')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

import 'dotenv/config'
import { PrismaClient } from '../src/generated/prisma/client.js'
import { PrismaPg } from '@prisma/adapter-pg'
import bcrypt from 'bcryptjs'

const adapter = new PrismaPg(process.env.DATABASE_URL!)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('🌱 Seeding database...')

  // Clean existing data
  await prisma.todo.deleteMany()
  await prisma.user.deleteMany()

  // Create demo user
  const salt = await bcrypt.genSalt(10)
  const hashedPassword = await bcrypt.hash('password123', salt)

  const user = await prisma.user.create({
    data: {
      email: 'demo@example.com',
      name: 'Demo User',
      password: hashedPassword,
    },
  })

  // Create sample todos
  const todos = await Promise.all([
    prisma.todo.create({
      data: { text: 'Learn Vue 3 Composition API', userId: user.id },
    }),
    prisma.todo.create({
      data: { text: 'Build a fullstack app with Express', userId: user.id },
    }),
    prisma.todo.create({
      data: { text: 'Master Prisma ORM', userId: user.id, completed: true },
    }),
    prisma.todo.create({
      data: { text: 'Deploy to production', userId: user.id },
    }),
  ])

  console.log(`✅ Created user: ${user.email}`)
  console.log(`✅ Created ${todos.length} todos`)
  console.log(`\n📧 Demo login: demo@example.com`)
  console.log(`🔑 Password: password123`)
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

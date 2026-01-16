import { PrismaClient } from '@/lib/generated/prisma/client'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

const adapter = new PrismaPg(pool)

const prismaClient = new PrismaClient({
  adapter,
})

declare global {
  var prisma: PrismaClient | undefined
}

export const prisma =
  global.prisma ?? prismaClient

if (process.env.NODE_ENV !== 'production') {
  global.prisma = prisma
}

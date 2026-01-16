import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  console.log('[test-prisma] handler start')
  try {
    // Simple raw query to verify DB connection. Works for PostgreSQL/MySQL/SQLite.
    const result = await prisma.$queryRaw`SELECT 1 as result`
    console.log('[test-prisma] query result', result)
    return NextResponse.json({ ok: true, result })
  } catch (error) {
    console.error('[test-prisma] error', error)
    return NextResponse.json({ ok: false, error: (error as Error).message || String(error) }, { status: 500 })
  }
}

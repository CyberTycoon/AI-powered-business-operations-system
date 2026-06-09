import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { dataSources } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'

export async function GET() {
  const sources = await db.select().from(dataSources)
  return NextResponse.json(sources)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { id, status } = body

  if (id && status) {
    // Toggle connection status
    const [updated] = await db
      .update(dataSources)
      .set({
        status,
        lastSyncAt: status === 'connected' ? new Date() : undefined,
      })
      .where(eq(dataSources.id, id))
      .returning()
    return NextResponse.json(updated)
  }

  return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
}

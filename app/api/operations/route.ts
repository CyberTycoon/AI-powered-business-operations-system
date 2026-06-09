import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { tasks } from '@/lib/db/schema'
import { desc, eq } from 'drizzle-orm'

export async function GET() {
  const allTasks = await db.select().from(tasks).orderBy(desc(tasks.createdAt))
  return NextResponse.json(allTasks)
}

export async function PATCH(req: NextRequest) {
  const body = await req.json()
  const { id, status } = body

  const [updated] = await db.update(tasks)
    .set({ status })
    .where(eq(tasks.id, id))
    .returning()

  return NextResponse.json(updated)
}

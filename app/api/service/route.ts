import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { serviceFeedback, activityLog } from '@/lib/db/schema'
import { desc, eq } from 'drizzle-orm'
import { runModule } from '@/lib/ai/runner'
import { ServiceAISchema } from '@/lib/ai/schemas'
import { servicePrompt } from '@/lib/ai/prompts'

const serviceModule = {
  type: 'service',
  label: 'Service Intelligence',
  role: 'fast' as const,
  system: 'You are a service quality analyst at Apex Digital. Analyze client feedback and respond only with valid JSON matching the requested schema.',
  schema: ServiceAISchema,
  buildPrompt: servicePrompt,
}

export async function GET() {
  const allFeedback = await db.select().from(serviceFeedback).orderBy(desc(serviceFeedback.createdAt))
  return NextResponse.json(allFeedback)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { source, feedbackText } = body

  const [inserted] = await db.insert(serviceFeedback).values({ source, feedbackText }).returning()

  try {
    const aiOutput = await runModule(serviceModule, { source, feedbackText })

    const [updated] = await db.update(serviceFeedback)
      .set({
        aiTheme: aiOutput.theme,
        aiSentiment: aiOutput.sentiment,
        aiImpact: aiOutput.impact,
        aiClusterLabel: aiOutput.clusterLabel,
        processedAt: new Date(),
      })
      .where(eq(serviceFeedback.id, inserted.id))
      .returning()

    await db.insert(activityLog).values({
      moduleType: 'service',
      eventType: 'feedback_processed',
      entityId: String(inserted.id),
      description: `Feedback processed: ${aiOutput.clusterLabel} — ${aiOutput.sentiment} sentiment`,
    })

    return NextResponse.json(updated)
  } catch (err) {
    console.error('AI processing error:', err)
    return NextResponse.json(inserted)
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { clientIssues, activityLog } from '@/lib/db/schema'
import { desc } from 'drizzle-orm'
import { eq } from 'drizzle-orm'
import { runModule } from '@/lib/ai/runner'
import { CustomerAISchema } from '@/lib/ai/schemas'
import { customerPrompt } from '@/lib/ai/prompts'

const customerModule = {
  type: 'customer',
  label: 'Customer Intelligence',
  role: 'fast' as const,
  system: 'You are a client success analyst at Apex Digital. Triage client issues and respond only with valid JSON matching the requested schema.',
  schema: CustomerAISchema,
  buildPrompt: customerPrompt,
}

export async function GET() {
  const allIssues = await db.select().from(clientIssues).orderBy(desc(clientIssues.createdAt))
  return NextResponse.json(allIssues)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { clientName, rawMessage } = body

  const [inserted] = await db.insert(clientIssues).values({
    clientName,
    rawMessage,
    status: 'open',
  }).returning()

  try {
    const aiOutput = await runModule(customerModule, { clientName, rawMessage })

    const [updated] = await db.update(clientIssues)
      .set({
        issueSummary: aiOutput.issueSummary,
        aiCategory: aiOutput.category,
        aiSentiment: aiOutput.sentiment,
        aiSeverity: aiOutput.severity,
        aiSuggestedResolution: aiOutput.suggestedResolution,
        aiReasoning: aiOutput.reasoning,
        processedAt: new Date(),
      })
      .where(eq(clientIssues.id, inserted.id))
      .returning()

    await db.insert(activityLog).values({
      moduleType: 'customer',
      eventType: 'issue_processed',
      entityId: String(inserted.id),
      description: `Issue from ${clientName}: ${aiOutput.issueSummary} (severity ${aiOutput.severity}/5)`,
    })

    return NextResponse.json(updated)
  } catch (err) {
    console.error('AI processing error:', err)
    return NextResponse.json(inserted)
  }
}

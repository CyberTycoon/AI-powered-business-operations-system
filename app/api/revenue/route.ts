import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { leads, activityLog } from '@/lib/db/schema'
import { desc } from 'drizzle-orm'
import { runModule } from '@/lib/ai/runner'
import { LeadAISchema } from '@/lib/ai/schemas'
import { revenuePrompt } from '@/lib/ai/prompts'

const revenueModule = {
  type: 'revenue',
  label: 'Revenue Intelligence',
  role: 'fast' as const,
  system: 'You are an expert sales analyst for Apex Digital, a full-service digital agency. Analyze leads and respond only with valid JSON matching the requested schema.',
  schema: LeadAISchema,
  buildPrompt: revenuePrompt,
}

export async function GET() {
  const allLeads = await db.select().from(leads).orderBy(desc(leads.createdAt))
  return NextResponse.json(allLeads)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { companyName, contactName, email, serviceInterest, message } = body

  // Insert raw lead
  const [inserted] = await db.insert(leads).values({
    companyName,
    contactName,
    email,
    serviceInterest,
    message,
    status: 'new',
  }).returning()

  try {
    // Run AI module
    const aiOutput = await runModule(revenueModule, { companyName, contactName, serviceInterest, message })

    // Update with AI results
    const [updated] = await db.update(leads)
      .set({
        aiScore: aiOutput.score,
        aiUrgency: aiOutput.urgency,
        aiCategory: aiOutput.category,
        aiSuggestedAction: aiOutput.suggestedAction,
        aiReasoning: aiOutput.reasoning,
        processedAt: new Date(),
      })
      .where(require('drizzle-orm').eq(leads.id, inserted.id))
      .returning()

    // Log activity
    await db.insert(activityLog).values({
      moduleType: 'revenue',
      eventType: 'lead_processed',
      entityId: String(inserted.id),
      description: `New lead from ${companyName} scored ${aiOutput.score}/10 — ${aiOutput.urgency} priority`,
    })

    return NextResponse.json(updated)
  } catch (err) {
    console.error('AI processing error:', err)
    return NextResponse.json(inserted)
  }
}

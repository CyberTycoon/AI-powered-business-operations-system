import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { leads, clientIssues, serviceFeedback, tasks, executiveBriefs, activityLog } from '@/lib/db/schema'
import { desc, gte, avg, count } from 'drizzle-orm'
import { executivePrompt } from '@/lib/ai/prompts'
import { getModel } from '@/lib/ai/provider'
import { streamText } from 'ai'

export async function GET() {
  const allBriefs = await db.select().from(executiveBriefs).orderBy(desc(executiveBriefs.createdAt))
  return NextResponse.json(allBriefs)
}

export async function POST() {
  const now = new Date()
  const weekAgo = new Date(now.getTime() - 7 * 86400000)

  // Gather week data
  const weekLeads = await db.select().from(leads).where(gte(leads.createdAt, weekAgo))
  const weekIssues = await db.select().from(clientIssues).where(gte(clientIssues.createdAt, weekAgo))
  const weekFeedback = await db.select().from(serviceFeedback).where(gte(serviceFeedback.createdAt, weekAgo))
  const allTasks = await db.select().from(tasks)

  const avgScore = weekLeads.length > 0
    ? Math.round(weekLeads.reduce((s, l) => s + (l.aiScore ?? 0), 0) / weekLeads.length * 10) / 10
    : 0

  const weekData = {
    periodStart: weekAgo.toDateString(),
    periodEnd: now.toDateString(),
    leads: {
      count: weekLeads.length,
      avgScore,
      highPriority: weekLeads.filter(l => (l.aiScore ?? 0) >= 7).length,
      categories: [...new Set(weekLeads.map(l => l.aiCategory).filter(Boolean))] as string[],
    },
    issues: {
      count: weekIssues.length,
      critical: weekIssues.filter(i => i.aiSentiment === 'critical').length,
      resolved: weekIssues.filter(i => i.status === 'resolved').length,
      topCategories: [...new Set(weekIssues.map(i => i.aiCategory).filter(Boolean))].slice(0, 3) as string[],
    },
    feedback: {
      count: weekFeedback.length,
      negativeCount: weekFeedback.filter(f => f.aiSentiment === 'negative' || f.aiSentiment === 'critical').length,
      topThemes: [...new Set(weekFeedback.map(f => f.aiTheme).filter(Boolean))].slice(0, 4) as string[],
    },
    tasks: {
      total: allTasks.length,
      completed: allTasks.filter(t => t.status === 'done').length,
      critical: allTasks.filter(t => t.priority === 'critical' && t.status !== 'done').length,
    },
  }

  const prompt = executivePrompt(weekData)
  const model = getModel('smart')

  const result = streamText({
    model,
    system: 'You are the COO of Apex Digital. Write executive intelligence briefs that are direct, specific, and immediately actionable. Respond in well-structured plain text.',
    prompt,
    onFinish: async ({ text }) => {
      try {
        const [brief] = await db.insert(executiveBriefs).values({
          periodStart: weekAgo,
          periodEnd: now,
          fullBriefText: text,
          risks: [],
          opportunities: [],
        }).returning()

        await db.insert(activityLog).values({
          moduleType: 'executive',
          eventType: 'brief_generated',
          entityId: String(brief.id),
          description: 'Weekly executive intelligence brief generated',
        })
      } catch (e) {
        console.error('Failed to save brief:', e)
      }
    },
  })

<<<<<<< HEAD
  return result.toDataStreamResponse()
=======
  return result.toTextStreamResponse()
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
}

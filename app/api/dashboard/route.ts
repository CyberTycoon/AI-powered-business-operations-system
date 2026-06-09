import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { leads, clientIssues, serviceFeedback, tasks, activityLog } from '@/lib/db/schema'
import { desc, gte } from 'drizzle-orm'

export async function GET() {
  const now = new Date()
  const weekAgo = new Date(now.getTime() - 7 * 86400000)

  const [allLeads, allIssues, allTasks, recentActivity] = await Promise.all([
    db.select().from(leads).where(gte(leads.createdAt, weekAgo)),
    db.select().from(clientIssues),
    db.select().from(tasks),
    db.select().from(activityLog).orderBy(desc(activityLog.createdAt)).limit(15),
  ])

  const avgScore = allLeads.length > 0
    ? Math.round(allLeads.reduce((s, l) => s + (l.aiScore ?? 0), 0) / allLeads.length * 10) / 10
    : 0

  const negativeFeedback = await db.select().from(serviceFeedback).where(gte(serviceFeedback.createdAt, weekAgo))
  const negCount = negativeFeedback.filter(f => f.aiSentiment === 'negative' || f.aiSentiment === 'critical').length
  const satisfactionScore = negativeFeedback.length > 0
    ? Math.round((1 - negCount / negativeFeedback.length) * 100)
    : 85

  return NextResponse.json({
    stats: {
      leadsThisWeek: allLeads.length,
      avgLeadScore: avgScore,
      openIssues: allIssues.filter(i => i.status === 'open' || i.status === 'in-progress').length,
      criticalIssues: allIssues.filter(i => i.aiSentiment === 'critical' && i.status !== 'resolved').length,
      pendingTasks: allTasks.filter(t => t.status === 'todo').length,
      criticalTasks: allTasks.filter(t => t.priority === 'critical' && t.status !== 'done').length,
      satisfactionScore,
    },
    recentActivity,
  })
}

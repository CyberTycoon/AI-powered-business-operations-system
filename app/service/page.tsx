'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  LineChart, Line
} from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'

interface Feedback {
  id: number
  source: string | null
  feedbackText: string
  aiTheme: string | null
  aiSentiment: string | null
  aiImpact: string | null
  aiClusterLabel: string | null
  createdAt: string
}

const sentimentColor: Record<string, string> = {
  positive: '#22c55e',
  neutral: '#94a3b8',
  negative: '#f97316',
  critical: '#ef4444',
}

const impactVariant: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'helps-retention': 'default',
  'hurts-retention': 'destructive',
  neutral: 'outline',
}

export default function ServicePage() {
  const [feedback, setFeedback] = useState<Feedback[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/service').then(r => r.json()).then(data => {
      setFeedback(data)
      setLoading(false)
    })
  }, [])

  // Theme counts for bar chart
  const themeCounts: Record<string, { positive: number; negative: number; total: number }> = {}
  feedback.forEach(f => {
    if (!f.aiTheme) return
    if (!themeCounts[f.aiTheme]) themeCounts[f.aiTheme] = { positive: 0, negative: 0, total: 0 }
    themeCounts[f.aiTheme].total++
    if (f.aiSentiment === 'positive') themeCounts[f.aiTheme].positive++
    if (f.aiSentiment === 'negative' || f.aiSentiment === 'critical') themeCounts[f.aiTheme].negative++
  })

  const themeData = Object.entries(themeCounts)
    .map(([theme, counts]) => ({ theme: theme.length > 16 ? theme.slice(0, 16) + '…' : theme, ...counts }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 6)

  // Cluster grouping
  const clusters: Record<string, Feedback[]> = {}
  feedback.forEach(f => {
    const key = f.aiClusterLabel ?? 'Uncategorized'
    if (!clusters[key]) clusters[key] = []
    clusters[key].push(f)
  })

  const sortedClusters = Object.entries(clusters)
    .sort(([, a], [, b]) => b.length - a.length)

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Service Intelligence</h1>
        <p className="text-sm text-muted-foreground">AI-clustered feedback on agency service quality</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Total Feedback</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">{feedback.length}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Hurts Retention</CardTitle></CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">
              {feedback.filter(f => f.aiImpact === 'hurts-retention').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Helps Retention</CardTitle></CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {feedback.filter(f => f.aiImpact === 'helps-retention').length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Theme Chart */}
      {themeData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Feedback by Theme</CardTitle>
            <CardDescription>Most mentioned service areas</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{ positive: { label: 'Positive', color: '#22c55e' }, negative: { label: 'Negative', color: '#ef4444' } }} className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={themeData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="theme" tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                  <YAxis tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="positive" fill="#22c55e" radius={[3, 3, 0, 0]} name="Positive" />
                  <Bar dataKey="negative" fill="#ef4444" radius={[3, 3, 0, 0]} name="Negative" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      )}

      {/* Cluster Cards */}
      {feedback.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No feedback yet. Load demo data or submit feedback on the <a href="/ingest" className="underline">Ingest page</a>.
          </CardContent>
        </Card>
      ) : (
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">Feedback Clusters</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {sortedClusters.map(([clusterLabel, items]) => {
              const negCount = items.filter(f => f.aiSentiment === 'negative' || f.aiSentiment === 'critical').length
              const posCount = items.filter(f => f.aiSentiment === 'positive').length
              const dominantImpact = items[0]?.aiImpact ?? 'neutral'
              return (
                <Card key={clusterLabel}>
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-sm">{clusterLabel}</CardTitle>
                      <Badge variant={impactVariant[dominantImpact] ?? 'outline'} className="text-xs shrink-0">
                        {dominantImpact === 'helps-retention' ? '↑ Retention' : dominantImpact === 'hurts-retention' ? '↓ Retention' : 'Neutral'}
                      </Badge>
                    </div>
                    <CardDescription>{items.length} {items.length === 1 ? 'entry' : 'entries'} · {posCount} positive, {negCount} negative</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {items.slice(0, 3).map(f => (
                        <div key={f.id} className="flex items-start gap-2">
                          <div
                            className="mt-1 h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: sentimentColor[f.aiSentiment ?? 'neutral'] }}
                          />
                          <p className="text-xs text-muted-foreground leading-relaxed">{f.feedbackText.slice(0, 100)}{f.feedbackText.length > 100 ? '…' : ''}</p>
                        </div>
                      ))}
                      {items.length > 3 && (
                        <p className="text-xs text-muted-foreground pl-4">+{items.length - 3} more</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

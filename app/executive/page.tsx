'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Separator } from '@/components/ui/separator'
<<<<<<< HEAD
import { Zap, TrendingUp, Users, Star, CheckSquare, AlertTriangle, Target, Loader2 } from 'lucide-react'
=======
import { ZapIcon, ChartIncreaseIcon, UserGroupIcon, StarIcon, CheckListIcon, AlertCircleIcon, Target01Icon, Loading01Icon } from 'hugeicons-react'
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
import { useCompletion } from '@ai-sdk/react'

interface Brief {
  id: number
  periodStart: string
  periodEnd: string
  revenueSummary: string | null
  customerSummary: string | null
  serviceSummary: string | null
  operationsSummary: string | null
  risks: string[]
  opportunities: string[]
  recommendedPriority: string | null
  fullBriefText: string | null
  createdAt: string
}

function parseSections(text: string): Record<string, string> {
  const sections: Record<string, string> = {}
  const lines = text.split('\n')
  let current = ''
  let buffer: string[] = []

  for (const line of lines) {
    const heading = line.match(/^#+\s+(.+)$/) || line.match(/^([A-Z][A-Z\s]+):?\s*$/)
    if (heading) {
      if (current && buffer.length) sections[current] = buffer.join('\n').trim()
      current = heading[1].trim()
      buffer = []
    } else {
      buffer.push(line)
    }
  }
  if (current && buffer.length) sections[current] = buffer.join('\n').trim()
  return sections
}

export default function ExecutivePage() {
  const [briefs, setBriefs] = useState<Brief[]>([])
  const [loading, setLoading] = useState(true)
  const [streaming, setStreaming] = useState(false)
  const [streamedText, setStreamedText] = useState('')

  useEffect(() => {
    fetch('/api/executive').then(r => r.json()).then(data => {
      setBriefs(data)
      setLoading(false)
    })
  }, [])

  async function generateBrief() {
    setStreaming(true)
    setStreamedText('')

    try {
      const res = await fetch('/api/executive', { method: 'POST' })
      if (!res.body) return

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let full = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value)
        // Parse AI SDK data stream format
        const lines = chunk.split('\n')
        for (const line of lines) {
          if (line.startsWith('0:')) {
            try {
              const text = JSON.parse(line.slice(2))
              full += text
              setStreamedText(full)
            } catch {}
          }
        }
      }

      // Refresh briefs
      const updated = await fetch('/api/executive').then(r => r.json())
      setBriefs(updated)
      setStreamedText('')
    } finally {
      setStreaming(false)
    }
  }

  const latestBrief = briefs[0]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Executive Intelligence</h1>
          <p className="text-sm text-muted-foreground">AI-synthesized weekly operations brief</p>
        </div>
        <Button onClick={generateBrief} disabled={streaming}>
<<<<<<< HEAD
          {streaming ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Zap className="mr-2 h-4 w-4" />}
=======
          {streaming ? <Loading01Icon className="mr-2 h-4 w-4 animate-spin" /> : <ZapIcon className="mr-2 h-4 w-4" />}
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
          {streaming ? 'Generating…' : 'Generate This Week\'s Brief'}
        </Button>
      </div>

      {/* Streaming Output */}
      {streaming && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
<<<<<<< HEAD
              <Loader2 className="h-4 w-4 animate-spin" />
=======
              <Loading01Icon className="h-4 w-4 animate-spin" />
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
              Generating executive brief…
            </CardTitle>
          </CardHeader>
          <CardContent>
            {streamedText ? (
              <pre className="text-sm leading-relaxed whitespace-pre-wrap font-sans">{streamedText}</pre>
            ) : (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {loading ? (
        <div className="space-y-3">
          <Skeleton className="h-48" />
          <Skeleton className="h-32" />
        </div>
      ) : briefs.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center space-y-3">
<<<<<<< HEAD
            <Zap className="h-8 w-8 text-muted-foreground mx-auto" />
=======
            <ZapIcon className="h-8 w-8 text-muted-foreground mx-auto" />
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
            <p className="text-sm text-muted-foreground">No executive briefs yet.</p>
            <p className="text-xs text-muted-foreground">Load demo data from the Dashboard, then click Generate to create your first brief.</p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">Latest Brief</Badge>
            <span className="text-sm text-muted-foreground">
              {new Date(latestBrief.periodStart).toLocaleDateString()} — {new Date(latestBrief.periodEnd).toLocaleDateString()}
            </span>
          </div>

          {/* Structured Sections from stored summaries */}
          {(latestBrief.risks?.length > 0 || latestBrief.opportunities?.length > 0 || latestBrief.recommendedPriority) && (
            <div className="grid gap-4 md:grid-cols-3">
              {latestBrief.risks?.length > 0 && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-1.5">
<<<<<<< HEAD
                      <AlertTriangle className="h-4 w-4 text-destructive" /> Top Risks
=======
                      <AlertCircleIcon className="h-4 w-4 text-destructive" /> Top Risks
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {latestBrief.risks.map((risk, i) => (
                      <Alert key={i} variant="destructive">
                        <AlertDescription className="text-xs">{risk}</AlertDescription>
                      </Alert>
                    ))}
                  </CardContent>
                </Card>
              )}

              {latestBrief.opportunities?.length > 0 && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-1.5">
<<<<<<< HEAD
                      <TrendingUp className="h-4 w-4 text-green-500" /> Opportunities
=======
                      <ChartIncreaseIcon className="h-4 w-4 text-green-500" /> Opportunities
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {latestBrief.opportunities.map((opp, i) => (
                      <Alert key={i}>
                        <AlertDescription className="text-xs">{opp}</AlertDescription>
                      </Alert>
                    ))}
                  </CardContent>
                </Card>
              )}

              {latestBrief.recommendedPriority && (
                <Card className="border-primary/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-1.5">
<<<<<<< HEAD
                      <Target className="h-4 w-4 text-primary" /> This Week's Priority
=======
                      <Target01Icon className="h-4 w-4 text-primary" /> This Week's Priority
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed">{latestBrief.recommendedPriority}</p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Module Summaries */}
          {(latestBrief.revenueSummary || latestBrief.customerSummary || latestBrief.serviceSummary || latestBrief.operationsSummary) && (
            <Accordion type="multiple" className="space-y-2">
              {latestBrief.revenueSummary && (
                <AccordionItem value="revenue" className="border rounded-lg px-4">
                  <AccordionTrigger className="text-sm font-medium hover:no-underline">
<<<<<<< HEAD
                    <div className="flex items-center gap-2"><TrendingUp className="h-4 w-4 text-blue-500" /> Revenue Outlook</div>
=======
                    <div className="flex items-center gap-2"><ChartIncreaseIcon className="h-4 w-4 text-blue-500" /> Revenue Outlook</div>
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                    {latestBrief.revenueSummary}
                  </AccordionContent>
                </AccordionItem>
              )}
              {latestBrief.customerSummary && (
                <AccordionItem value="customer" className="border rounded-lg px-4">
                  <AccordionTrigger className="text-sm font-medium hover:no-underline">
<<<<<<< HEAD
                    <div className="flex items-center gap-2"><Users className="h-4 w-4 text-purple-500" /> Client Health</div>
=======
                    <div className="flex items-center gap-2"><UserGroupIcon className="h-4 w-4 text-purple-500" /> Client Health</div>
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                    {latestBrief.customerSummary}
                  </AccordionContent>
                </AccordionItem>
              )}
              {latestBrief.serviceSummary && (
                <AccordionItem value="service" className="border rounded-lg px-4">
                  <AccordionTrigger className="text-sm font-medium hover:no-underline">
<<<<<<< HEAD
                    <div className="flex items-center gap-2"><Star className="h-4 w-4 text-amber-500" /> Service Quality</div>
=======
                    <div className="flex items-center gap-2"><StarIcon className="h-4 w-4 text-amber-500" /> Service Quality</div>
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                    {latestBrief.serviceSummary}
                  </AccordionContent>
                </AccordionItem>
              )}
              {latestBrief.operationsSummary && (
                <AccordionItem value="ops" className="border rounded-lg px-4">
                  <AccordionTrigger className="text-sm font-medium hover:no-underline">
<<<<<<< HEAD
                    <div className="flex items-center gap-2"><CheckSquare className="h-4 w-4 text-green-500" /> Operations Status</div>
=======
                    <div className="flex items-center gap-2"><CheckListIcon className="h-4 w-4 text-green-500" /> Operations Status</div>
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                    {latestBrief.operationsSummary}
                  </AccordionContent>
                </AccordionItem>
              )}
            </Accordion>
          )}

          {/* Full Brief Text */}
          {latestBrief.fullBriefText && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Full Brief</CardTitle>
                <CardDescription>Complete AI-generated executive intelligence document</CardDescription>
              </CardHeader>
              <CardContent>
                <pre className="text-sm leading-relaxed whitespace-pre-wrap font-sans text-muted-foreground">
                  {latestBrief.fullBriefText}
                </pre>
              </CardContent>
            </Card>
          )}

          {/* Previous Briefs */}
          {briefs.length > 1 && (
            <div>
              <Separator className="my-4" />
              <h3 className="text-sm font-semibold text-muted-foreground mb-3">Previous Briefs</h3>
              <div className="space-y-2">
                {briefs.slice(1).map(brief => (
                  <div key={brief.id} className="flex items-center justify-between rounded-lg border p-3">
                    <span className="text-sm">
                      {new Date(brief.periodStart).toLocaleDateString()} — {new Date(brief.periodEnd).toLocaleDateString()}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {new Date(brief.createdAt).toLocaleDateString()}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

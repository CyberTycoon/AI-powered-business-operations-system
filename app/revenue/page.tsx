'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
<<<<<<< HEAD
import { TrendingUp, AlertCircle, CheckCircle2, Clock } from 'lucide-react'
=======
import { ChartIncreaseIcon, AlertCircleIcon, CheckmarkCircle01Icon, Clock01Icon } from 'hugeicons-react'
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3

interface Lead {
  id: number
  companyName: string
  contactName: string
  email: string
  serviceInterest: string | null
  message: string
  aiScore: number | null
  aiUrgency: string | null
  aiCategory: string | null
  aiSuggestedAction: string | null
  aiReasoning: string | null
  status: string
  createdAt: string
}

const urgencyVariant: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  critical: 'destructive',
  high: 'default',
  medium: 'secondary',
  low: 'outline',
}

const statusIcon: Record<string, React.ReactNode> = {
<<<<<<< HEAD
  new: <Clock className="h-3 w-3" />,
  contacted: <AlertCircle className="h-3 w-3" />,
  qualified: <CheckCircle2 className="h-3 w-3" />,
  lost: <AlertCircle className="h-3 w-3" />,
=======
  new: <Clock01Icon className="h-3 w-3" />,
  contacted: <AlertCircleIcon className="h-3 w-3" />,
  qualified: <CheckmarkCircle01Icon className="h-3 w-3" />,
  lost: <AlertCircleIcon className="h-3 w-3" />,
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const days = Math.floor(diff / 86400000)
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  return `${days}d ago`
}

export default function RevenuePage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Lead | null>(null)

  useEffect(() => {
    fetch('/api/revenue').then(r => r.json()).then(data => {
      setLeads(data)
      setLoading(false)
    })
  }, [])

  const highPriority = leads.filter(l => (l.aiScore ?? 0) >= 7).length
  const avgScore = leads.length > 0
    ? Math.round(leads.reduce((s, l) => s + (l.aiScore ?? 0), 0) / leads.length * 10) / 10
    : 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Revenue Intelligence</h1>
        <p className="text-sm text-muted-foreground">AI-scored leads and new business inquiries</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{leads.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg AI Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgScore}<span className="text-sm font-normal text-muted-foreground">/10</span></div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">High Priority</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{highPriority}</div>
            <p className="text-xs text-muted-foreground">Score 7 or above</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Lead Queue</CardTitle>
          <CardDescription>Click any row to view full AI analysis</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
          {loading ? (
            <div className="p-6 space-y-3">
              {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
            </div>
          ) : leads.length === 0 ? (
            <div className="py-12 text-center text-sm text-muted-foreground">
              No leads yet. Use the <a href="/ingest" className="underline">Ingest page</a> to add a lead or load demo data from the Dashboard.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company</TableHead>
                  <TableHead className="hidden sm:table-cell">Category</TableHead>
                  <TableHead className="hidden md:table-cell">Source</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Urgency</TableHead>
                  <TableHead className="hidden sm:table-cell">Status</TableHead>
                  <TableHead className="hidden lg:table-cell">Received</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leads.map((lead) => (
                  <TableRow
                    key={lead.id}
                    className="cursor-pointer"
                    onClick={() => setSelected(lead)}
                  >
                    <TableCell>
                      <div>
                        <p className="font-medium text-sm">{lead.companyName}</p>
                        <p className="text-xs text-muted-foreground">{lead.contactName}</p>
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <span className="text-sm">{lead.aiCategory ?? '—'}</span>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <Badge variant="outline" className="text-xs font-normal">
                        {(lead as any).source ?? 'Manual Entry'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {lead.aiScore != null ? (
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium w-6">{lead.aiScore}</span>
                          <Progress value={lead.aiScore * 10} className="w-16 h-1.5" />
                        </div>
                      ) : '—'}
                    </TableCell>
                    <TableCell>
                      {lead.aiUrgency ? (
                        <Badge variant={urgencyVariant[lead.aiUrgency] ?? 'outline'} className="capitalize">
                          {lead.aiUrgency}
                        </Badge>
                      ) : '—'}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <div className="flex items-center gap-1 text-sm capitalize">
                        {statusIcon[lead.status]}
                        {lead.status}
                      </div>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                      {timeAgo(lead.createdAt)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
          </div>
        </CardContent>
      </Card>

      {/* Lead Detail Sheet */}
      <Sheet open={!!selected} onOpenChange={() => setSelected(null)}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
          {selected && (
            <>
              <SheetHeader className="pb-4">
                <SheetTitle>{selected.companyName}</SheetTitle>
                <SheetDescription>{selected.contactName} · {selected.email}</SheetDescription>
              </SheetHeader>

              <div className="space-y-4">
                <div className="flex gap-2 flex-wrap">
                  {selected.aiScore != null && (
                    <Badge variant="outline">Score: {selected.aiScore}/10</Badge>
                  )}
                  {selected.aiUrgency && (
                    <Badge variant={urgencyVariant[selected.aiUrgency] ?? 'outline'} className="capitalize">
                      {selected.aiUrgency}
                    </Badge>
                  )}
                  {selected.aiCategory && (
                    <Badge variant="secondary">{selected.aiCategory}</Badge>
                  )}
                </div>

                <Separator />

                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Their Message</p>
                  <p className="text-sm leading-relaxed">{selected.message}</p>
                </div>

                {selected.aiSuggestedAction && (
                  <Alert>
<<<<<<< HEAD
                    <TrendingUp className="h-4 w-4" />
=======
                    <ChartIncreaseIcon className="h-4 w-4" />
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
                    <AlertDescription>
                      <strong>Suggested Action:</strong> {selected.aiSuggestedAction}
                    </AlertDescription>
                  </Alert>
                )}

                {selected.aiReasoning && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">AI Reasoning</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{selected.aiReasoning}</p>
                  </div>
                )}

                {selected.aiScore != null && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">Lead Score</p>
                    <div className="flex items-center gap-3">
                      <Progress value={selected.aiScore * 10} className="flex-1" />
                      <span className="text-sm font-medium">{selected.aiScore}/10</span>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}

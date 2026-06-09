'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
<<<<<<< HEAD
import { AlertTriangle, CheckCircle2, Clock, Wrench } from 'lucide-react'
=======
import { AlertCircleIcon, CheckmarkCircle01Icon, Clock01Icon, Wrench01Icon } from 'hugeicons-react'
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3

interface Issue {
  id: number
  clientName: string
  issueSummary: string | null
  rawMessage: string
  aiCategory: string | null
  aiSentiment: string | null
  aiSeverity: number | null
  aiSuggestedResolution: string | null
  aiReasoning: string | null
  status: string
  createdAt: string
}

const sentimentVariant: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  critical: 'destructive',
  negative: 'default',
  neutral: 'secondary',
  positive: 'outline',
}

const statusIcon: Record<string, React.ReactNode> = {
<<<<<<< HEAD
  open: <Clock className="h-3 w-3" />,
  'in-progress': <Wrench className="h-3 w-3" />,
  resolved: <CheckCircle2 className="h-3 w-3" />,
=======
  open: <Clock01Icon className="h-3 w-3" />,
  'in-progress': <Wrench01Icon className="h-3 w-3" />,
  resolved: <CheckmarkCircle01Icon className="h-3 w-3" />,
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const days = Math.floor(diff / 86400000)
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  return `${days}d ago`
}

export default function CustomersPage() {
  const [issues, setIssues] = useState<Issue[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Issue | null>(null)

  useEffect(() => {
    fetch('/api/customers').then(r => r.json()).then(data => {
      setIssues(data)
      setLoading(false)
    })
  }, [])

  const critical = issues.filter(i => i.aiSentiment === 'critical' && i.status !== 'resolved')
  const open = issues.filter(i => i.status === 'open' || i.status === 'in-progress')
  const resolved = issues.filter(i => i.status === 'resolved')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Customer Intelligence</h1>
        <p className="text-sm text-muted-foreground">AI-triaged client issues and support requests</p>
      </div>

      {critical.length > 0 && (
        <Alert variant="destructive">
<<<<<<< HEAD
          <AlertTriangle className="h-4 w-4" />
=======
          <AlertCircleIcon className="h-4 w-4" />
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
          <AlertDescription>
            <strong>{critical.length} critical {critical.length === 1 ? 'issue' : 'issues'} open:</strong>{' '}
            {critical.map(i => i.clientName).join(', ')} — requires immediate attention.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Total Issues</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">{issues.length}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Open / In Progress</CardTitle></CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{open.length}</div>
            {critical.length > 0 && <p className="text-xs text-destructive font-medium">{critical.length} critical</p>}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Resolved</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold text-green-600 dark:text-green-400">{resolved.length}</div></CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Issues Queue</CardTitle>
          <CardDescription>Click any row to view AI triage and resolution guidance</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6 space-y-3">
              {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
            </div>
          ) : issues.length === 0 ? (
            <div className="py-12 text-center text-sm text-muted-foreground">
              No issues yet. Use the <a href="/ingest" className="underline">Ingest page</a> or load demo data.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client</TableHead>
                  <TableHead>Summary</TableHead>
<<<<<<< HEAD
                  <TableHead>Source</TableHead>
=======
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
                  <TableHead>Category</TableHead>
                  <TableHead>Sentiment</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Received</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {issues.map((issue) => (
                  <TableRow key={issue.id} className="cursor-pointer" onClick={() => setSelected(issue)}>
                    <TableCell className="font-medium text-sm">{issue.clientName}</TableCell>
                    <TableCell className="text-sm max-w-xs truncate">{issue.issueSummary ?? issue.rawMessage.slice(0, 60) + '…'}</TableCell>
<<<<<<< HEAD
                    <TableCell>
                      <Badge variant="outline" className="text-xs font-normal">
                        {(issue as any).source ?? 'Manual Entry'}
                      </Badge>
                    </TableCell>
=======
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
                    <TableCell className="text-sm">{issue.aiCategory ?? '—'}</TableCell>
                    <TableCell>
                      {issue.aiSentiment ? (
                        <Badge variant={sentimentVariant[issue.aiSentiment] ?? 'outline'} className="capitalize">
                          {issue.aiSentiment}
                        </Badge>
                      ) : '—'}
                    </TableCell>
                    <TableCell>
                      {issue.aiSeverity != null ? (
                        <span className={`text-sm font-medium ${issue.aiSeverity >= 4 ? 'text-destructive' : issue.aiSeverity <= 2 ? 'text-green-600 dark:text-green-400' : ''}`}>
                          {issue.aiSeverity}/5
                        </span>
                      ) : '—'}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm capitalize">
                        {statusIcon[issue.status]}
                        {issue.status}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{timeAgo(issue.createdAt)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Sheet open={!!selected} onOpenChange={() => setSelected(null)}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
          {selected && (
            <>
              <SheetHeader className="pb-4">
                <SheetTitle>{selected.clientName}</SheetTitle>
                <SheetDescription>{selected.aiCategory ?? 'Client Issue'}</SheetDescription>
              </SheetHeader>
              <div className="space-y-4">
                <div className="flex gap-2 flex-wrap">
                  {selected.aiSentiment && (
                    <Badge variant={sentimentVariant[selected.aiSentiment] ?? 'outline'} className="capitalize">
                      {selected.aiSentiment}
                    </Badge>
                  )}
                  {selected.aiSeverity != null && (
                    <Badge variant="outline">Severity: {selected.aiSeverity}/5</Badge>
                  )}
                  <Badge variant="secondary" className="capitalize">{selected.status}</Badge>
                </div>

                <Separator />

                {selected.issueSummary && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Summary</p>
                    <p className="text-sm font-medium">{selected.issueSummary}</p>
                  </div>
                )}

                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Client Message</p>
                  <p className="text-sm leading-relaxed">{selected.rawMessage}</p>
                </div>

                {selected.aiSuggestedResolution && (
                  <Alert>
<<<<<<< HEAD
                    <Wrench className="h-4 w-4" />
=======
                    <Wrench01Icon className="h-4 w-4" />
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
                    <AlertDescription>
                      <strong>Suggested Resolution:</strong> {selected.aiSuggestedResolution}
                    </AlertDescription>
                  </Alert>
                )}

                {selected.aiReasoning && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">AI Reasoning</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{selected.aiReasoning}</p>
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

'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'
import {
<<<<<<< HEAD
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  TrendingUp,
  Users,
  MessageSquare,
  Loader2,
  CheckCircle2,
  Zap,
  ArrowRight,
=======
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import {
    TrendingUp,
    Users,
    MessageSquare,
    Loader2,
    CheckCircle2,
    Zap,
    ArrowRight,
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
} from 'lucide-react'
import Link from 'next/link'

interface LeadResult {
<<<<<<< HEAD
  companyName: string
  aiScore: number | null
  aiUrgency: string | null
  aiCategory: string | null
  aiSuggestedAction: string | null
  aiReasoning: string | null
}

interface IssueResult {
  clientName: string
  issueSummary: string | null
  aiSentiment: string | null
  aiSeverity: number | null
  aiCategory: string | null
  aiSuggestedResolution: string | null
}

interface FeedbackResult {
  aiTheme: string | null
  aiSentiment: string | null
  aiImpact: string | null
  aiClusterLabel: string | null
}

const urgencyVariant: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  critical: 'destructive',
  high: 'default',
  medium: 'secondary',
  low: 'outline',
}

const sentimentVariant: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  critical: 'destructive',
  negative: 'default',
  neutral: 'secondary',
  positive: 'outline',
}

const impactVariant: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  'helps-retention': 'default',
  'hurts-retention': 'destructive',
  neutral: 'outline',
}

export default function IngestPage() {
  // Lead form state
  const [leadForm, setLeadForm] = useState({
    companyName: '', contactName: '', email: '', serviceInterest: '', message: '',
  })
  const [leadLoading, setLeadLoading] = useState(false)
  const [leadResult, setLeadResult] = useState<LeadResult | null>(null)

  // Issue form state
  const [issueForm, setIssueForm] = useState({ clientName: '', rawMessage: '' })
  const [issueLoading, setIssueLoading] = useState(false)
  const [issueResult, setIssueResult] = useState<IssueResult | null>(null)

  // Feedback form state
  const [feedbackForm, setFeedbackForm] = useState({ source: '', feedbackText: '' })
  const [feedbackLoading, setFeedbackLoading] = useState(false)
  const [feedbackResult, setFeedbackResult] = useState<FeedbackResult | null>(null)

  async function submitLead() {
    if (!leadForm.companyName || !leadForm.message) return
    setLeadLoading(true)
    setLeadResult(null)
    try {
      const res = await fetch('/api/revenue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadForm),
      })
      const data = await res.json()
      setLeadResult(data)
      setLeadForm({ companyName: '', contactName: '', email: '', serviceInterest: '', message: '' })
    } finally {
      setLeadLoading(false)
    }
  }

  async function submitIssue() {
    if (!issueForm.clientName || !issueForm.rawMessage) return
    setIssueLoading(true)
    setIssueResult(null)
    try {
      const res = await fetch('/api/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(issueForm),
      })
      const data = await res.json()
      setIssueResult(data)
      setIssueForm({ clientName: '', rawMessage: '' })
    } finally {
      setIssueLoading(false)
    }
  }

  async function submitFeedback() {
    if (!feedbackForm.feedbackText) return
    setFeedbackLoading(true)
    setFeedbackResult(null)
    try {
      const res = await fetch('/api/service', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(feedbackForm),
      })
      const data = await res.json()
      setFeedbackResult(data)
      setFeedbackForm({ source: '', feedbackText: '' })
    } finally {
      setFeedbackLoading(false)
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Ingest Data</h1>
        <p className="text-sm text-muted-foreground">
          Submit real data and watch the AI process it live — scored, categorized, and routed instantly
        </p>
      </div>

      <Alert>
        <Zap className="h-4 w-4" />
        <AlertDescription>
          This is the live demo trigger. Submit anything below and the AI pipeline runs in real time.
          Results appear in the relevant module immediately.
        </AlertDescription>
      </Alert>

      <Tabs defaultValue="lead" className="max-w-2xl">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="lead" className="flex items-center gap-1.5">
            <TrendingUp className="h-3.5 w-3.5" />
            Lead
          </TabsTrigger>
          <TabsTrigger value="issue" className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" />
            Client Issue
          </TabsTrigger>
          <TabsTrigger value="feedback" className="flex items-center gap-1.5">
            <MessageSquare className="h-3.5 w-3.5" />
            Feedback
          </TabsTrigger>
        </TabsList>

        {/* ── LEAD TAB ── */}
        <TabsContent value="lead" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">New Lead Inquiry</CardTitle>
              <CardDescription>
                Submit a new business inquiry. AI will score it, assign urgency, and suggest a next action.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company Name *</Label>
                  <Input
                    id="companyName"
                    placeholder="Acme Corp"
                    value={leadForm.companyName}
                    onChange={e => setLeadForm(f => ({ ...f, companyName: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contactName">Contact Name</Label>
                  <Input
                    id="contactName"
                    placeholder="Jane Smith"
                    value={leadForm.contactName}
                    onChange={e => setLeadForm(f => ({ ...f, contactName: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="jane@acme.com"
                    value={leadForm.email}
                    onChange={e => setLeadForm(f => ({ ...f, email: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serviceInterest">Service Interest</Label>
                  <Select
                    value={leadForm.serviceInterest}
                    onValueChange={v => setLeadForm(f => ({ ...f, serviceInterest: v }))}
                  >
                    <SelectTrigger id="serviceInterest">
                      <SelectValue placeholder="Select service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Web Development">Web Development</SelectItem>
                      <SelectItem value="SEO & Content">SEO & Content</SelectItem>
                      <SelectItem value="Social Media">Social Media</SelectItem>
                      <SelectItem value="Brand Strategy">Brand Strategy</SelectItem>
                      <SelectItem value="Email Marketing">Email Marketing</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Their Message *</Label>
                <Textarea
                  id="message"
                  placeholder="Paste or type what the lead said. The more detail, the better the AI analysis."
                  rows={4}
                  value={leadForm.message}
                  onChange={e => setLeadForm(f => ({ ...f, message: e.target.value }))}
                />
              </div>

              <Button
                onClick={submitLead}
                disabled={leadLoading || !leadForm.companyName || !leadForm.message}
                className="w-full"
              >
                {leadLoading
                  ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> AI is processing…</>
                  : <><Zap className="mr-2 h-4 w-4" /> Process with AI</>
                }
              </Button>
            </CardContent>
          </Card>

          {/* Lead Result */}
          {leadLoading && (
            <Card>
              <CardContent className="pt-6 space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Gemini is analyzing this lead…
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-muted rounded animate-pulse w-3/4" />
                  <div className="h-3 bg-muted rounded animate-pulse w-1/2" />
                  <div className="h-3 bg-muted rounded animate-pulse w-2/3" />
                </div>
              </CardContent>
            </Card>
          )}

          {leadResult && !leadLoading && (
            <Card className="border-green-200 dark:border-green-900">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <CardTitle className="text-base text-green-700 dark:text-green-400">
                    Lead Processed — {leadResult.companyName}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2 flex-wrap">
                  {leadResult.aiScore != null && (
                    <Badge variant="outline">Score: {leadResult.aiScore}/10</Badge>
                  )}
                  {leadResult.aiUrgency && (
                    <Badge variant={urgencyVariant[leadResult.aiUrgency] ?? 'outline'} className="capitalize">
                      {leadResult.aiUrgency} priority
                    </Badge>
                  )}
                  {leadResult.aiCategory && (
                    <Badge variant="secondary">{leadResult.aiCategory}</Badge>
                  )}
                </div>

                {leadResult.aiScore != null && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-1.5">Lead Score</p>
                    <div className="flex items-center gap-3">
                      <Progress value={leadResult.aiScore * 10} className="flex-1" />
                      <span className="text-sm font-medium w-8">{leadResult.aiScore}/10</span>
                    </div>
                  </div>
                )}

                {leadResult.aiSuggestedAction && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Suggested Action</p>
                    <p className="text-sm">{leadResult.aiSuggestedAction}</p>
                  </div>
                )}

                {leadResult.aiReasoning && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">AI Reasoning</p>
                    <p className="text-sm text-muted-foreground">{leadResult.aiReasoning}</p>
                  </div>
                )}

                <Separator />
                <Link href="/revenue">
                  <Button variant="outline" size="sm" className="w-full">
                    View in Revenue Intelligence <ArrowRight className="ml-2 h-3.5 w-3.5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* ── ISSUE TAB ── */}
        <TabsContent value="issue" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Client Issue or Complaint</CardTitle>
              <CardDescription>
                Submit a client message or complaint. AI will triage it, assign severity, and suggest a resolution.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="clientName">Client Name *</Label>
                <Input
                  id="clientName"
                  placeholder="Zephyr Fashion"
                  value={issueForm.clientName}
                  onChange={e => setIssueForm(f => ({ ...f, clientName: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="rawMessage">Their Message *</Label>
                <Textarea
                  id="rawMessage"
                  placeholder="Paste what the client said — email, Slack message, support ticket, anything."
                  rows={5}
                  value={issueForm.rawMessage}
                  onChange={e => setIssueForm(f => ({ ...f, rawMessage: e.target.value }))}
                />
              </div>

              <Button
                onClick={submitIssue}
                disabled={issueLoading || !issueForm.clientName || !issueForm.rawMessage}
                className="w-full"
              >
                {issueLoading
                  ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> AI is triaging…</>
                  : <><Zap className="mr-2 h-4 w-4" /> Triage with AI</>
                }
              </Button>
            </CardContent>
          </Card>

          {/* Issue Result */}
          {issueLoading && (
            <Card>
              <CardContent className="pt-6 space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Gemini is triaging this issue…
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-muted rounded animate-pulse w-3/4" />
                  <div className="h-3 bg-muted rounded animate-pulse w-1/2" />
                </div>
              </CardContent>
            </Card>
          )}

          {issueResult && !issueLoading && (
            <Card className="border-green-200 dark:border-green-900">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <CardTitle className="text-base text-green-700 dark:text-green-400">
                    Issue Triaged — {issueResult.clientName}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2 flex-wrap">
                  {issueResult.aiSentiment && (
                    <Badge variant={sentimentVariant[issueResult.aiSentiment] ?? 'outline'} className="capitalize">
                      {issueResult.aiSentiment}
                    </Badge>
                  )}
                  {issueResult.aiSeverity != null && (
                    <Badge variant="outline">Severity: {issueResult.aiSeverity}/5</Badge>
                  )}
                  {issueResult.aiCategory && (
                    <Badge variant="secondary">{issueResult.aiCategory}</Badge>
                  )}
                </div>

                {issueResult.issueSummary && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Summary</p>
                    <p className="text-sm font-medium">{issueResult.issueSummary}</p>
                  </div>
                )}

                {issueResult.aiSuggestedResolution && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Suggested Resolution</p>
                    <p className="text-sm">{issueResult.aiSuggestedResolution}</p>
                  </div>
                )}

                <Separator />
                <Link href="/customers">
                  <Button variant="outline" size="sm" className="w-full">
                    View in Customer Intelligence <ArrowRight className="ml-2 h-3.5 w-3.5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* ── FEEDBACK TAB ── */}
        <TabsContent value="feedback" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Service Feedback</CardTitle>
              <CardDescription>
                Submit client feedback about your agency's services. AI will cluster it and assess retention impact.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="source">Source</Label>
                <Select
                  value={feedbackForm.source}
                  onValueChange={v => setFeedbackForm(f => ({ ...f, source: v }))}
                >
                  <SelectTrigger id="source">
                    <SelectValue placeholder="Where did this come from?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Monthly Survey">Monthly Survey</SelectItem>
                    <SelectItem value="NPS Survey">NPS Survey</SelectItem>
                    <SelectItem value="Exit Interview">Exit Interview</SelectItem>
                    <SelectItem value="Client Survey">Client Survey</SelectItem>
                    <SelectItem value="Slack Message">Slack Message</SelectItem>
                    <SelectItem value="Email">Email</SelectItem>
                    <SelectItem value="Call Notes">Call Notes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="feedbackText">Feedback *</Label>
                <Textarea
                  id="feedbackText"
                  placeholder="Paste the feedback exactly as received — surveys, emails, call notes, anything."
                  rows={5}
                  value={feedbackForm.feedbackText}
                  onChange={e => setFeedbackForm(f => ({ ...f, feedbackText: e.target.value }))}
                />
              </div>

              <Button
                onClick={submitFeedback}
                disabled={feedbackLoading || !feedbackForm.feedbackText}
                className="w-full"
              >
                {feedbackLoading
                  ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> AI is analyzing…</>
                  : <><Zap className="mr-2 h-4 w-4" /> Analyze with AI</>
                }
              </Button>
            </CardContent>
          </Card>

          {/* Feedback Result */}
          {feedbackLoading && (
            <Card>
              <CardContent className="pt-6 space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Gemini is analyzing this feedback…
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-muted rounded animate-pulse w-3/4" />
                  <div className="h-3 bg-muted rounded animate-pulse w-1/2" />
                </div>
              </CardContent>
            </Card>
          )}

          {feedbackResult && !feedbackLoading && (
            <Card className="border-green-200 dark:border-green-900">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <CardTitle className="text-base text-green-700 dark:text-green-400">
                    Feedback Analyzed
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2 flex-wrap">
                  {feedbackResult.aiSentiment && (
                    <Badge variant={sentimentVariant[feedbackResult.aiSentiment] ?? 'outline'} className="capitalize">
                      {feedbackResult.aiSentiment}
                    </Badge>
                  )}
                  {feedbackResult.aiImpact && (
                    <Badge variant={impactVariant[feedbackResult.aiImpact] ?? 'outline'}>
                      {feedbackResult.aiImpact === 'helps-retention' ? '↑ Helps Retention'
                        : feedbackResult.aiImpact === 'hurts-retention' ? '↓ Hurts Retention'
                        : 'Neutral Impact'}
                    </Badge>
                  )}
                </div>

                {feedbackResult.aiTheme && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Theme</p>
                    <p className="text-sm font-medium">{feedbackResult.aiTheme}</p>
                  </div>
                )}

                {feedbackResult.aiClusterLabel && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Cluster</p>
                    <p className="text-sm">{feedbackResult.aiClusterLabel}</p>
                  </div>
                )}

                <Separator />
                <Link href="/service">
                  <Button variant="outline" size="sm" className="w-full">
                    View in Service Intelligence <ArrowRight className="ml-2 h-3.5 w-3.5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
=======
    companyName: string
    aiScore: number | null
    aiUrgency: string | null
    aiCategory: string | null
    aiSuggestedAction: string | null
    aiReasoning: string | null
}

interface IssueResult {
    clientName: string
    issueSummary: string | null
    aiSentiment: string | null
    aiSeverity: number | null
    aiCategory: string | null
    aiSuggestedResolution: string | null
}

interface FeedbackResult {
    aiTheme: string | null
    aiSentiment: string | null
    aiImpact: string | null
    aiClusterLabel: string | null
}

const urgencyVariant: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
    critical: 'destructive',
    high: 'default',
    medium: 'secondary',
    low: 'outline',
}

const sentimentVariant: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
    critical: 'destructive',
    negative: 'default',
    neutral: 'secondary',
    positive: 'outline',
}

const impactVariant: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
    'helps-retention': 'default',
    'hurts-retention': 'destructive',
    neutral: 'outline',
}

export default function IngestPage() {
    // Lead form state
    const [leadForm, setLeadForm] = useState({
        companyName: '', contactName: '', email: '', serviceInterest: '', message: '',
    })
    const [leadLoading, setLeadLoading] = useState(false)
    const [leadResult, setLeadResult] = useState<LeadResult | null>(null)

    // Issue form state
    const [issueForm, setIssueForm] = useState({ clientName: '', rawMessage: '' })
    const [issueLoading, setIssueLoading] = useState(false)
    const [issueResult, setIssueResult] = useState<IssueResult | null>(null)

    // Feedback form state
    const [feedbackForm, setFeedbackForm] = useState({ source: '', feedbackText: '' })
    const [feedbackLoading, setFeedbackLoading] = useState(false)
    const [feedbackResult, setFeedbackResult] = useState<FeedbackResult | null>(null)

    async function submitLead() {
        if (!leadForm.companyName || !leadForm.message) return
        setLeadLoading(true)
        setLeadResult(null)
        try {
            const res = await fetch('/api/revenue', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(leadForm),
            })
            const data = await res.json()
            setLeadResult(data)
            setLeadForm({ companyName: '', contactName: '', email: '', serviceInterest: '', message: '' })
        } finally {
            setLeadLoading(false)
        }
    }

    async function submitIssue() {
        if (!issueForm.clientName || !issueForm.rawMessage) return
        setIssueLoading(true)
        setIssueResult(null)
        try {
            const res = await fetch('/api/customers', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(issueForm),
            })
            const data = await res.json()
            setIssueResult(data)
            setIssueForm({ clientName: '', rawMessage: '' })
        } finally {
            setIssueLoading(false)
        }
    }

    async function submitFeedback() {
        if (!feedbackForm.feedbackText) return
        setFeedbackLoading(true)
        setFeedbackResult(null)
        try {
            const res = await fetch('/api/service', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(feedbackForm),
            })
            const data = await res.json()
            setFeedbackResult(data)
            setFeedbackForm({ source: '', feedbackText: '' })
        } finally {
            setFeedbackLoading(false)
        }
    }

    return (
        <div className="space-y-6 max-w-2xl">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight">Ingest Data</h1>
                <p className="text-sm text-muted-foreground">
                    Submit real data and watch the AI process it live — scored, categorized, and routed instantly
                </p>
            </div>

            <Alert>
                <Zap className="h-4 w-4" />
                <AlertDescription>
                    This is the live demo trigger. Submit anything below and the AI pipeline runs in real time.
                    Results appear in the relevant module immediately.
                </AlertDescription>
            </Alert>

            <Tabs defaultValue="lead">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="lead" className="flex items-center gap-1.5">
                        <TrendingUp className="h-3.5 w-3.5" />
                        Lead
                    </TabsTrigger>
                    <TabsTrigger value="issue" className="flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5" />
                        Client Issue
                    </TabsTrigger>
                    <TabsTrigger value="feedback" className="flex items-center gap-1.5">
                        <MessageSquare className="h-3.5 w-3.5" />
                        Feedback
                    </TabsTrigger>
                </TabsList>

                {/* ── LEAD TAB ── */}
                <TabsContent value="lead" className="space-y-4 mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">New Lead Inquiry</CardTitle>
                            <CardDescription>
                                Submit a new business inquiry. AI will score it, assign urgency, and suggest a next action.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="companyName">Company Name *</Label>
                                    <Input
                                        id="companyName"
                                        placeholder="Acme Corp"
                                        value={leadForm.companyName}
                                        onChange={e => setLeadForm(f => ({ ...f, companyName: e.target.value }))}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="contactName">Contact Name</Label>
                                    <Input
                                        id="contactName"
                                        placeholder="Jane Smith"
                                        value={leadForm.contactName}
                                        onChange={e => setLeadForm(f => ({ ...f, contactName: e.target.value }))}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="jane@acme.com"
                                        value={leadForm.email}
                                        onChange={e => setLeadForm(f => ({ ...f, email: e.target.value }))}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="serviceInterest">Service Interest</Label>
                                    <Select
                                        value={leadForm.serviceInterest}
                                        onValueChange={v => setLeadForm(f => ({ ...f, serviceInterest: v }))}
                                    >
                                        <SelectTrigger id="serviceInterest">
                                            <SelectValue placeholder="Select service" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Web Development">Web Development</SelectItem>
                                            <SelectItem value="SEO & Content">SEO & Content</SelectItem>
                                            <SelectItem value="Social Media">Social Media</SelectItem>
                                            <SelectItem value="Brand Strategy">Brand Strategy</SelectItem>
                                            <SelectItem value="Email Marketing">Email Marketing</SelectItem>
                                            <SelectItem value="Other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="message">Their Message *</Label>
                                <Textarea
                                    id="message"
                                    placeholder="Paste or type what the lead said. The more detail, the better the AI analysis."
                                    rows={4}
                                    value={leadForm.message}
                                    onChange={e => setLeadForm(f => ({ ...f, message: e.target.value }))}
                                />
                            </div>

                            <Button
                                onClick={submitLead}
                                disabled={leadLoading || !leadForm.companyName || !leadForm.message}
                                className="w-full"
                            >
                                {leadLoading
                                    ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> AI is processing…</>
                                    : <><Zap className="mr-2 h-4 w-4" /> Process with AI</>
                                }
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Lead Result */}
                    {leadLoading && (
                        <Card>
                            <CardContent className="pt-6 space-y-3">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Gemini is analyzing this lead…
                                </div>
                                <div className="space-y-2">
                                    <div className="h-3 bg-muted rounded animate-pulse w-3/4" />
                                    <div className="h-3 bg-muted rounded animate-pulse w-1/2" />
                                    <div className="h-3 bg-muted rounded animate-pulse w-2/3" />
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {leadResult && !leadLoading && (
                        <Card className="border-green-200 dark:border-green-900">
                            <CardHeader className="pb-3">
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                                    <CardTitle className="text-base text-green-700 dark:text-green-400">
                                        Lead Processed — {leadResult.companyName}
                                    </CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex gap-2 flex-wrap">
                                    {leadResult.aiScore != null && (
                                        <Badge variant="outline">Score: {leadResult.aiScore}/10</Badge>
                                    )}
                                    {leadResult.aiUrgency && (
                                        <Badge variant={urgencyVariant[leadResult.aiUrgency] ?? 'outline'} className="capitalize">
                                            {leadResult.aiUrgency} priority
                                        </Badge>
                                    )}
                                    {leadResult.aiCategory && (
                                        <Badge variant="secondary">{leadResult.aiCategory}</Badge>
                                    )}
                                </div>

                                {leadResult.aiScore != null && (
                                    <div>
                                        <p className="text-xs text-muted-foreground mb-1.5">Lead Score</p>
                                        <div className="flex items-center gap-3">
                                            <Progress value={leadResult.aiScore * 10} className="flex-1" />
                                            <span className="text-sm font-medium w-8">{leadResult.aiScore}/10</span>
                                        </div>
                                    </div>
                                )}

                                {leadResult.aiSuggestedAction && (
                                    <div>
                                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Suggested Action</p>
                                        <p className="text-sm">{leadResult.aiSuggestedAction}</p>
                                    </div>
                                )}

                                {leadResult.aiReasoning && (
                                    <div>
                                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">AI Reasoning</p>
                                        <p className="text-sm text-muted-foreground">{leadResult.aiReasoning}</p>
                                    </div>
                                )}

                                <Separator />
                                <Link href="/revenue">
                                    <Button variant="outline" size="sm" className="w-full">
                                        View in Revenue Intelligence <ArrowRight className="ml-2 h-3.5 w-3.5" />
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    )}
                </TabsContent>

                {/* ── ISSUE TAB ── */}
                <TabsContent value="issue" className="space-y-4 mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Client Issue or Complaint</CardTitle>
                            <CardDescription>
                                Submit a client message or complaint. AI will triage it, assign severity, and suggest a resolution.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="clientName">Client Name *</Label>
                                <Input
                                    id="clientName"
                                    placeholder="Zephyr Fashion"
                                    value={issueForm.clientName}
                                    onChange={e => setIssueForm(f => ({ ...f, clientName: e.target.value }))}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="rawMessage">Their Message *</Label>
                                <Textarea
                                    id="rawMessage"
                                    placeholder="Paste what the client said — email, Slack message, support ticket, anything."
                                    rows={5}
                                    value={issueForm.rawMessage}
                                    onChange={e => setIssueForm(f => ({ ...f, rawMessage: e.target.value }))}
                                />
                            </div>

                            <Button
                                onClick={submitIssue}
                                disabled={issueLoading || !issueForm.clientName || !issueForm.rawMessage}
                                className="w-full"
                            >
                                {issueLoading
                                    ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> AI is triaging…</>
                                    : <><Zap className="mr-2 h-4 w-4" /> Triage with AI</>
                                }
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Issue Result */}
                    {issueLoading && (
                        <Card>
                            <CardContent className="pt-6 space-y-3">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Gemini is triaging this issue…
                                </div>
                                <div className="space-y-2">
                                    <div className="h-3 bg-muted rounded animate-pulse w-3/4" />
                                    <div className="h-3 bg-muted rounded animate-pulse w-1/2" />
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {issueResult && !issueLoading && (
                        <Card className="border-green-200 dark:border-green-900">
                            <CardHeader className="pb-3">
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                                    <CardTitle className="text-base text-green-700 dark:text-green-400">
                                        Issue Triaged — {issueResult.clientName}
                                    </CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex gap-2 flex-wrap">
                                    {issueResult.aiSentiment && (
                                        <Badge variant={sentimentVariant[issueResult.aiSentiment] ?? 'outline'} className="capitalize">
                                            {issueResult.aiSentiment}
                                        </Badge>
                                    )}
                                    {issueResult.aiSeverity != null && (
                                        <Badge variant="outline">Severity: {issueResult.aiSeverity}/5</Badge>
                                    )}
                                    {issueResult.aiCategory && (
                                        <Badge variant="secondary">{issueResult.aiCategory}</Badge>
                                    )}
                                </div>

                                {issueResult.issueSummary && (
                                    <div>
                                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Summary</p>
                                        <p className="text-sm font-medium">{issueResult.issueSummary}</p>
                                    </div>
                                )}

                                {issueResult.aiSuggestedResolution && (
                                    <div>
                                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Suggested Resolution</p>
                                        <p className="text-sm">{issueResult.aiSuggestedResolution}</p>
                                    </div>
                                )}

                                <Separator />
                                <Link href="/customers">
                                    <Button variant="outline" size="sm" className="w-full">
                                        View in Customer Intelligence <ArrowRight className="ml-2 h-3.5 w-3.5" />
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    )}
                </TabsContent>

                {/* ── FEEDBACK TAB ── */}
                <TabsContent value="feedback" className="space-y-4 mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Service Feedback</CardTitle>
                            <CardDescription>
                                Submit client feedback about your agency's services. AI will cluster it and assess retention impact.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="source">Source</Label>
                                <Select
                                    value={feedbackForm.source}
                                    onValueChange={v => setFeedbackForm(f => ({ ...f, source: v }))}
                                >
                                    <SelectTrigger id="source">
                                        <SelectValue placeholder="Where did this come from?" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Monthly Survey">Monthly Survey</SelectItem>
                                        <SelectItem value="NPS Survey">NPS Survey</SelectItem>
                                        <SelectItem value="Exit Interview">Exit Interview</SelectItem>
                                        <SelectItem value="Client Survey">Client Survey</SelectItem>
                                        <SelectItem value="Slack Message">Slack Message</SelectItem>
                                        <SelectItem value="Email">Email</SelectItem>
                                        <SelectItem value="Call Notes">Call Notes</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="feedbackText">Feedback *</Label>
                                <Textarea
                                    id="feedbackText"
                                    placeholder="Paste the feedback exactly as received — surveys, emails, call notes, anything."
                                    rows={5}
                                    value={feedbackForm.feedbackText}
                                    onChange={e => setFeedbackForm(f => ({ ...f, feedbackText: e.target.value }))}
                                />
                            </div>

                            <Button
                                onClick={submitFeedback}
                                disabled={feedbackLoading || !feedbackForm.feedbackText}
                                className="w-full"
                            >
                                {feedbackLoading
                                    ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> AI is analyzing…</>
                                    : <><Zap className="mr-2 h-4 w-4" /> Analyze with AI</>
                                }
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Feedback Result */}
                    {feedbackLoading && (
                        <Card>
                            <CardContent className="pt-6 space-y-3">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Gemini is analyzing this feedback…
                                </div>
                                <div className="space-y-2">
                                    <div className="h-3 bg-muted rounded animate-pulse w-3/4" />
                                    <div className="h-3 bg-muted rounded animate-pulse w-1/2" />
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {feedbackResult && !feedbackLoading && (
                        <Card className="border-green-200 dark:border-green-900">
                            <CardHeader className="pb-3">
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                                    <CardTitle className="text-base text-green-700 dark:text-green-400">
                                        Feedback Analyzed
                                    </CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex gap-2 flex-wrap">
                                    {feedbackResult.aiSentiment && (
                                        <Badge variant={sentimentVariant[feedbackResult.aiSentiment] ?? 'outline'} className="capitalize">
                                            {feedbackResult.aiSentiment}
                                        </Badge>
                                    )}
                                    {feedbackResult.aiImpact && (
                                        <Badge variant={impactVariant[feedbackResult.aiImpact] ?? 'outline'}>
                                            {feedbackResult.aiImpact === 'helps-retention' ? '↑ Helps Retention'
                                                : feedbackResult.aiImpact === 'hurts-retention' ? '↓ Hurts Retention'
                                                    : 'Neutral Impact'}
                                        </Badge>
                                    )}
                                </div>

                                {feedbackResult.aiTheme && (
                                    <div>
                                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Theme</p>
                                        <p className="text-sm font-medium">{feedbackResult.aiTheme}</p>
                                    </div>
                                )}

                                {feedbackResult.aiClusterLabel && (
                                    <div>
                                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">Cluster</p>
                                        <p className="text-sm">{feedbackResult.aiClusterLabel}</p>
                                    </div>
                                )}

                                <Separator />
                                <Link href="/service">
                                    <Button variant="outline" size="sm" className="w-full">
                                        View in Service Intelligence <ArrowRight className="ml-2 h-3.5 w-3.5" />
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    )}
                </TabsContent>
            </Tabs>
        </div>
    )
}
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3

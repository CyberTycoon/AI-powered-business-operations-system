'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import {
  TrendingUp, Users, CheckSquare, Star, AlertTriangle,
  Zap, ArrowRight, Database
} from 'lucide-react'
import Link from 'next/link'

interface DashboardData {
  stats: {
    leadsThisWeek: number
    avgLeadScore: number
    openIssues: number
    criticalIssues: number
    pendingTasks: number
    criticalTasks: number
    satisfactionScore: number
  }
  recentActivity: Array<{
    id: number
    moduleType: string
    eventType: string
    entityId: string | null
    description: string
    createdAt: string
  }>
}

const moduleColors: Record<string, string> = {
  revenue: 'bg-blue-500',
  customer: 'bg-purple-500',
  service: 'bg-amber-500',
  operations: 'bg-green-500',
  executive: 'bg-rose-500',
}

const moduleIcons: Record<string, React.ReactNode> = {
  revenue: <TrendingUp className="h-3 w-3" />,
  customer: <Users className="h-3 w-3" />,
  service: <Star className="h-3 w-3" />,
  operations: <CheckSquare className="h-3 w-3" />,
  executive: <Zap className="h-3 w-3" />,
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  if (hours < 1) return 'Just now'
  if (hours < 24) return `${hours}h ago`
  return `${days}d ago`
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [seeding, setSeeding] = useState(false)
  const [seeded, setSeeded] = useState(false)

  useEffect(() => {
    fetch('/api/dashboard').then(r => r.json()).then(setData)
  }, [seeded])

  async function handleSeed() {
    setSeeding(true)
    await fetch('/api/seed', { method: 'POST' })
    setSeeding(false)
    setSeeded(s => !s)
  }

  if (!data) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Skeleton className="md:col-span-2 h-64 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      </div>
    )
  }

  const { stats, recentActivity } = data
  const isEmpty = stats.leadsThisWeek === 0 && recentActivity.length === 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">Operations Dashboard</h1>
          <p className="text-sm text-muted-foreground">Vigil — AI Intelligence Overview</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleSeed} disabled={seeding} className="self-start sm:self-auto shrink-0">
          <Database className="mr-2 h-4 w-4" />
          {seeding ? 'Seeding…' : 'Load Demo Data'}
        </Button>
      </div>

      {isEmpty && (
        <Alert>
          <Database className="h-4 w-4" />
          <AlertDescription>
            No data yet. Click <strong>Load Demo Data</strong> above to populate the system with 3 weeks of realistic agency data.
          </AlertDescription>
        </Alert>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Leads This Week</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.leadsThisWeek}</div>
            <p className="text-xs text-muted-foreground">Avg score: {stats.avgLeadScore}/10</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Issues</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.openIssues}</div>
            {stats.criticalIssues > 0 && (
              <p className="text-xs text-destructive font-medium">{stats.criticalIssues} critical</p>
            )}
            {stats.criticalIssues === 0 && (
              <p className="text-xs text-muted-foreground">None critical</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
            <CheckSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendingTasks}</div>
            {stats.criticalTasks > 0 && (
              <p className="text-xs text-destructive font-medium">{stats.criticalTasks} critical open</p>
            )}
            {stats.criticalTasks === 0 && (
              <p className="text-xs text-muted-foreground">No critical tasks</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Satisfaction Score</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.satisfactionScore}%</div>
            <p className="text-xs text-muted-foreground">Based on this week's feedback</p>
          </CardContent>
        </Card>
      </div>

      {/* Activity Feed + Quick Links */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Recent Activity</CardTitle>
            <CardDescription>Latest events across all intelligence modules</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-72">
              {recentActivity.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">No activity yet. Load demo data to get started.</p>
              ) : (
                <div className="space-y-3">
                  {recentActivity.map((event) => (
                    <div key={event.id} className="flex items-start gap-3">
                      <div className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white ${moduleColors[event.moduleType] ?? 'bg-muted'}`}>
                        {moduleIcons[event.moduleType]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm leading-snug">{event.description}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{timeAgo(event.createdAt)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quick Access</CardTitle>
            <CardDescription>Navigate to modules</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { label: 'Revenue Intelligence', href: '/revenue', icon: TrendingUp, color: 'text-blue-500' },
              { label: 'Customer Intelligence', href: '/customers', icon: Users, color: 'text-purple-500' },
              { label: 'Service Intelligence', href: '/service', icon: Star, color: 'text-amber-500' },
              { label: 'Team Operations', href: '/operations', icon: CheckSquare, color: 'text-green-500' },
              { label: 'Executive Brief', href: '/executive', icon: Zap, color: 'text-rose-500' },
            ].map((item) => (
              <Link key={item.href} href={item.href}>
                <div className="flex items-center justify-between rounded-md p-2 hover:bg-muted transition-colors cursor-pointer">
                  <div className="flex items-center gap-2">
                    <item.icon className={`h-4 w-4 ${item.color}`} />
                    <span className="text-sm">{item.label}</span>
                  </div>
                  <ArrowRight className="h-3 w-3 text-muted-foreground" />
                </div>
              </Link>
            ))}
            <Separator className="my-2" />
            <Link href="/ingest">
              <div className="flex items-center justify-between rounded-md p-2 hover:bg-muted transition-colors cursor-pointer">
                <div className="flex items-center gap-2">
                  <Database className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Ingest New Data</span>
                </div>
                <ArrowRight className="h-3 w-3 text-muted-foreground" />
              </div>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Critical Alerts */}
      {stats.criticalIssues > 0 && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            {stats.criticalIssues} critical client {stats.criticalIssues === 1 ? 'issue requires' : 'issues require'} immediate attention.{' '}
            <Link href="/customers" className="font-medium underline underline-offset-2">View issues →</Link>
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}

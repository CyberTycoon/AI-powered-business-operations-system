'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Mail, Globe, Webhook, FileSpreadsheet, MessageSquare,
  Database, CheckCircle2, XCircle, RefreshCw, Plus,
  TrendingUp, Users, Star, Layers, Info
} from 'lucide-react'
import { toast } from 'sonner'

interface DataSource {
  id: number
  name: string
  type: string
  module: string
  status: string
  description: string | null
  configKey: string | null
  lastSyncAt: string | null
  recordCount: number | null
  isDemo: boolean | null
  createdAt: string
}

const typeIcon: Record<string, React.ReactNode> = {
  email: <Mail className="h-4 w-4" />,
  form: <Globe className="h-4 w-4" />,
  webhook: <Webhook className="h-4 w-4" />,
  csv: <FileSpreadsheet className="h-4 w-4" />,
  slack: <MessageSquare className="h-4 w-4" />,
  crm: <Database className="h-4 w-4" />,
}

const typeLabel: Record<string, string> = {
  email: 'Email',
  form: 'Form',
  webhook: 'Webhook',
  csv: 'CSV Import',
  slack: 'Slack',
  crm: 'CRM',
}

const moduleIcon: Record<string, React.ReactNode> = {
  revenue: <TrendingUp className="h-3.5 w-3.5" />,
  customer: <Users className="h-3.5 w-3.5" />,
  service: <Star className="h-3.5 w-3.5" />,
  all: <Layers className="h-3.5 w-3.5" />,
}

const moduleLabel: Record<string, string> = {
  revenue: 'Revenue',
  customer: 'Customers',
  service: 'Service',
  all: 'All Modules',
}

const moduleColor: Record<string, string> = {
  revenue: 'text-blue-500',
  customer: 'text-purple-500',
  service: 'text-amber-500',
  all: 'text-muted-foreground',
}

function timeAgo(dateStr: string | null) {
  if (!dateStr) return 'Never'
  const diff = Date.now() - new Date(dateStr).getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  return `${days}d ago`
}

function SourceCard({ source, onToggle }: { source: DataSource; onToggle: (id: number, status: string) => void }) {
  const isConnected = source.status === 'connected'

  return (
    <Card className={isConnected ? '' : 'opacity-75'}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${isConnected ? 'bg-primary/10 border-primary/20 text-primary' : 'bg-muted border-border text-muted-foreground'}`}>
              {typeIcon[source.type] ?? <Database className="h-4 w-4" />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="text-sm font-medium">{source.name}</p>
                {source.isDemo && (
                  <Badge variant="outline" className="text-xs">Demo</Badge>
                )}
                <Badge variant="secondary" className="text-xs">
                  {typeLabel[source.type] ?? source.type}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{source.description}</p>

              <div className="flex items-center gap-3 mt-2 flex-wrap">
                <div className={`flex items-center gap-1 text-xs ${moduleColor[source.module]}`}>
                  {moduleIcon[source.module]}
                  {moduleLabel[source.module] ?? source.module}
                </div>

                {isConnected && (
                  <>
                    <span className="text-xs text-muted-foreground">
                      Last sync: {timeAgo(source.lastSyncAt)}
                    </span>
                    {source.recordCount != null && source.recordCount > 0 && (
                      <span className="text-xs text-muted-foreground">
                        {source.recordCount} records
                      </span>
                    )}
                  </>
                )}

                {source.configKey && (
                  <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono">
                    {source.configKey}
                  </code>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isConnected ? (
              <div className="flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400 font-medium">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Connected
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <XCircle className="h-3.5 w-3.5" />
                Disconnected
              </div>
            )}
            <Button
              variant={isConnected ? 'outline' : 'default'}
              size="sm"
              className="text-xs h-7"
              onClick={() => onToggle(source.id, isConnected ? 'disconnected' : 'connected')}
            >
              {isConnected ? 'Disconnect' : 'Connect'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

const availableSources = [
  { name: 'Typeform', type: 'form', description: 'Connect Typeform surveys directly to any intelligence module' },
  { name: 'Pipedrive', type: 'crm', description: 'Sync deals and contacts from Pipedrive CRM' },
  { name: 'Salesforce', type: 'crm', description: 'Enterprise CRM integration for large team deployments' },
  { name: 'Notion', type: 'webhook', description: 'Push Notion database entries into the operations module' },
  { name: 'Airtable', type: 'csv', description: 'Bulk import from Airtable bases via webhook or CSV' },
  { name: 'Freshdesk', type: 'webhook', description: 'Route Freshdesk tickets into customer intelligence' },
]

export default function SourcesPage() {
  const [sources, setSources] = useState<DataSource[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/sources').then(r => r.json()).then(data => {
      setSources(data)
      setLoading(false)
    })
  }, [])

  async function handleToggle(id: number, newStatus: string) {
    const res = await fetch('/api/sources', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status: newStatus }),
    })
    const updated = await res.json()
    setSources(prev => prev.map(s => s.id === id ? updated : s))
    toast(newStatus === 'connected' ? 'Source connected' : 'Source disconnected')
  }

  const connected = sources.filter(s => s.status === 'connected')
  const byModule = (module: string) => sources.filter(s => s.module === module || s.module === 'all')

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-3">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-24" />)}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Data Sources</h1>
        <p className="text-sm text-muted-foreground">
          Configure where each intelligence module gets its data from
        </p>
      </div>

      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          In production deployments, each source connects via API key, webhook URL, or OAuth.
          This demo shows the full source architecture — connect real integrations per client deployment.
        </AlertDescription>
      </Alert>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Connected Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">{connected.length}</div>
            <p className="text-xs text-muted-foreground">of {sources.length} configured</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Records Ingested</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {sources.reduce((s, src) => s + (src.recordCount ?? 0), 0)}
            </div>
            <p className="text-xs text-muted-foreground">across all active sources</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Last Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {timeAgo(connected.reduce((latest, s) => {
                if (!s.lastSyncAt) return latest
                if (!latest) return s.lastSyncAt
                return new Date(s.lastSyncAt) > new Date(latest) ? s.lastSyncAt : latest
              }, null as string | null))}
            </div>
            <p className="text-xs text-muted-foreground">most recent sync</p>
          </CardContent>
        </Card>
      </div>

      {/* Sources by module */}
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Sources</TabsTrigger>
          <TabsTrigger value="revenue" className="flex items-center gap-1.5">
            <TrendingUp className="h-3.5 w-3.5" /> Revenue
          </TabsTrigger>
          <TabsTrigger value="customer" className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" /> Customers
          </TabsTrigger>
          <TabsTrigger value="service" className="flex items-center gap-1.5">
            <Star className="h-3.5 w-3.5" /> Service
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4 space-y-3">
          {sources.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-sm text-muted-foreground">
                No sources configured. Load demo data from the Dashboard to populate sources.
              </CardContent>
            </Card>
          ) : (
            sources.map(source => (
              <SourceCard key={source.id} source={source} onToggle={handleToggle} />
            ))
          )}
        </TabsContent>

        {['revenue', 'customer', 'service'].map(module => (
          <TabsContent key={module} value={module} className="mt-4 space-y-3">
            {byModule(module).length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center text-sm text-muted-foreground">
                  No sources for this module yet.
                </CardContent>
              </Card>
            ) : (
              byModule(module).map(source => (
                <SourceCard key={source.id} source={source} onToggle={handleToggle} />
              ))
            )}
          </TabsContent>
        ))}
      </Tabs>

      {/* Available integrations */}
      <div>
        <Separator className="mb-6" />
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold">Available Integrations</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Add new data sources to any module</p>
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {availableSources.map((src) => (
            <Card key={src.name} className="opacity-60">
              <CardContent className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border bg-muted text-muted-foreground">
                      {typeIcon[src.type] ?? <Database className="h-4 w-4" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{src.name}</p>
                      <p className="text-xs text-muted-foreground">{src.description}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="text-xs h-7 shrink-0" disabled>
                    <Plus className="mr-1 h-3 w-3" /> Add
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

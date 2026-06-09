'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
<<<<<<< HEAD
import { MoreHorizontal, Calendar } from 'lucide-react'
=======
import { MoreHorizontalIcon, Calendar01Icon } from 'hugeicons-react'
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3

interface Task {
  id: number
  title: string
  description: string | null
  suggestedOwner: string | null
  deadline: string | null
  priority: string
  status: string
  triggerModule: string | null
  createdAt: string
}

const priorityVariant: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  critical: 'destructive',
  high: 'default',
  medium: 'secondary',
  low: 'outline',
}

const moduleColor: Record<string, string> = {
  revenue: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
  customer: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300',
  service: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
  operations: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
}

function ownerInitials(name: string | null) {
  if (!name) return '?'
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
}

function formatDeadline(dateStr: string | null) {
  if (!dateStr) return null
  const d = new Date(dateStr)
  const diff = d.getTime() - Date.now()
  const days = Math.ceil(diff / 86400000)
  if (days < 0) return { label: `${Math.abs(days)}d overdue`, overdue: true }
  if (days === 0) return { label: 'Due today', overdue: true }
  if (days === 1) return { label: 'Due tomorrow', overdue: false }
  return { label: `Due in ${days}d`, overdue: false }
}

const columns = [
  { id: 'todo', label: 'To Do' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'done', label: 'Done' },
]

export default function OperationsPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/operations').then(r => r.json()).then(data => {
      setTasks(data)
      setLoading(false)
    })
  }, [])

  async function updateStatus(id: number, status: string) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status } : t))
    await fetch('/api/operations', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    })
  }

  const tasksByStatus = (status: string) => tasks.filter(t => t.status === status)

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid gap-4 md:grid-cols-3">
          {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-96" />)}
        </div>
      </div>
    )
  }

  return (
    <TooltipProvider>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Team Operations</h1>
          <p className="text-sm text-muted-foreground">AI-generated tasks from intelligence module events</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Open Tasks</CardTitle></CardHeader>
            <CardContent><div className="text-2xl font-bold">{tasksByStatus('todo').length}</div></CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">In Progress</CardTitle></CardHeader>
            <CardContent><div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{tasksByStatus('in-progress').length}</div></CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Completed</CardTitle></CardHeader>
            <CardContent><div className="text-2xl font-bold text-green-600 dark:text-green-400">{tasksByStatus('done').length}</div></CardContent>
          </Card>
        </div>

        {tasks.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-sm text-muted-foreground">
              No tasks yet. Load demo data from the Dashboard to populate the board.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {columns.map(col => (
              <div key={col.id}>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold">{col.label}</h2>
                  <Badge variant="outline" className="text-xs">{tasksByStatus(col.id).length}</Badge>
                </div>
                <div className="space-y-3">
                  {tasksByStatus(col.id).length === 0 ? (
                    <div className="rounded-lg border border-dashed p-6 text-center text-xs text-muted-foreground">
                      No tasks
                    </div>
                  ) : (
                    tasksByStatus(col.id).map(task => {
                      const deadline = formatDeadline(task.deadline)
                      return (
                        <Card key={task.id} className="relative">
                          <CardContent className="p-3 space-y-2">
                            <div className="flex items-start justify-between gap-1">
                              <p className="text-sm font-medium leading-snug pr-6">{task.title}</p>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-6 w-6 absolute top-2 right-2 shrink-0">
<<<<<<< HEAD
                                    <MoreHorizontal className="h-3 w-3" />
=======
                                    <MoreHorizontalIcon className="h-3 w-3" />
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  {columns.filter(c => c.id !== col.id).map(c => (
                                    <DropdownMenuItem key={c.id} onClick={() => updateStatus(task.id, c.id)}>
                                      Move to {c.label}
                                    </DropdownMenuItem>
                                  ))}
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>

                            {task.description && (
                              <p className="text-xs text-muted-foreground leading-relaxed">{task.description}</p>
                            )}

                            <div className="flex items-center justify-between flex-wrap gap-1 pt-1">
                              <div className="flex items-center gap-1.5">
                                <Badge variant={priorityVariant[task.priority] ?? 'outline'} className="text-xs capitalize">
                                  {task.priority}
                                </Badge>
                                {task.triggerModule && (
                                  <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${moduleColor[task.triggerModule] ?? 'bg-muted'}`}>
                                    {task.triggerModule}
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center gap-1.5">
                                {deadline && (
                                  <span className={`flex items-center gap-0.5 text-xs ${deadline.overdue ? 'text-destructive' : 'text-muted-foreground'}`}>
<<<<<<< HEAD
                                    <Calendar className="h-3 w-3" />
=======
                                    <Calendar01Icon className="h-3 w-3" />
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
                                    {deadline.label}
                                  </span>
                                )}
                                {task.suggestedOwner && (
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Avatar className="h-6 w-6">
                                        <AvatarFallback className="text-xs">{ownerInitials(task.suggestedOwner)}</AvatarFallback>
                                      </Avatar>
                                    </TooltipTrigger>
                                    <TooltipContent>{task.suggestedOwner}</TooltipContent>
                                  </Tooltip>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </TooltipProvider>
  )
}

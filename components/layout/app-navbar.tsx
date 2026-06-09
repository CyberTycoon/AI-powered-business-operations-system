'use client'

import { usePathname } from 'next/navigation'
<<<<<<< HEAD
import { Moon, Sun, Bell } from 'lucide-react'
=======
import { Moon01Icon, Sun01Icon, Notification01Icon } from 'hugeicons-react'
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

const routeNames: Record<string, string> = {
  dashboard: 'Dashboard',
  revenue: 'Revenue Intelligence',
  customers: 'Customer Intelligence',
  service: 'Service Intelligence',
  operations: 'Team Operations',
  executive: 'Executive Intelligence',
  ingest: 'Ingest Data',
}

export function AppNavbar() {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const segments = pathname.split('/').filter(Boolean)
  const currentPage = segments[0] ? routeNames[segments[0]] ?? segments[0] : 'Dashboard'

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem className="hidden md:block">
<<<<<<< HEAD
            <BreadcrumbLink href="/dashboard">Vigil</BreadcrumbLink>
=======
            <BreadcrumbLink href="/dashboard">Apex Digital</BreadcrumbLink>
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
          </BreadcrumbItem>
          <BreadcrumbSeparator className="hidden md:block" />
          <BreadcrumbItem>
            <BreadcrumbPage>{currentPage}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="ml-auto flex items-center gap-2">
        <Button variant="ghost" size="icon" className="h-8 w-8">
<<<<<<< HEAD
          <Bell className="h-4 w-4" />
=======
          <Notification01Icon className="h-4 w-4" />
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
<<<<<<< HEAD
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
=======
          <Sun01Icon className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon01Icon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
          <span className="sr-only">Toggle theme</span>
        </Button>
      </div>
    </header>
  )
}

'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
<<<<<<< HEAD
  LayoutDashboard,
  TrendingUp,
  Users,
  MessageSquare,
  CheckSquare,
  FileText,
  Upload,
  Zap,
  Database,
} from 'lucide-react'
=======
  DashboardBrowsingIcon,
  ChartIncreaseIcon,
  UserGroupIcon,
  BubbleChatIcon,
  CheckListIcon,
  File01Icon,
  Upload01Icon,
  ZapIcon,
} from 'hugeicons-react'
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from '@/components/ui/sidebar'
import { Badge } from '@/components/ui/badge'

const navItems = [
  {
    title: 'Overview',
    items: [
<<<<<<< HEAD
      { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
=======
      { title: 'Dashboard', href: '/dashboard', icon: DashboardBrowsingIcon },
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
    ],
  },
  {
    title: 'Intelligence Modules',
    items: [
<<<<<<< HEAD
      { title: 'Revenue', href: '/revenue', icon: TrendingUp },
      { title: 'Customers', href: '/customers', icon: Users },
      { title: 'Service', href: '/service', icon: MessageSquare },
      { title: 'Operations', href: '/operations', icon: CheckSquare },
      { title: 'Executive', href: '/executive', icon: FileText },
    ],
  },
  {
    title: 'Configuration',
    items: [
      { title: 'Data Sources', href: '/sources', icon: Database },
      { title: 'Ingest Data', href: '/ingest', icon: Upload },
=======
      { title: 'Revenue', href: '/revenue', icon: ChartIncreaseIcon },
      { title: 'Customers', href: '/customers', icon: UserGroupIcon },
      { title: 'Service', href: '/service', icon: BubbleChatIcon },
      { title: 'Operations', href: '/operations', icon: CheckListIcon },
      { title: 'Executive', href: '/executive', icon: File01Icon },
    ],
  },
  {
    title: 'Demo',
    items: [
      { title: 'Ingest Data', href: '/ingest', icon: Upload01Icon },
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
    ],
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="border-b px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
<<<<<<< HEAD
            <Zap className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <p className="text-sm font-semibold">Vigil</p>
=======
            <ZapIcon className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <p className="text-sm font-semibold">Watchman</p>
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
            <p className="text-xs text-muted-foreground">Ops Intelligence</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {navItems.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.href || pathname.startsWith(item.href + '/')}
                    >
                      <Link href={item.href}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t px-4 py-3">
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-xs">Demo Mode</Badge>
          <span className="text-xs text-muted-foreground">Gemini 2.5</span>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

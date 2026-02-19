'use client'

import { Bell, Menu, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/use-auth'
import { cn } from '@/lib/utils'

interface TopbarProps {
  sidebarCollapsed: boolean
  onMenuClick: () => void
}

export function Topbar({ sidebarCollapsed, onMenuClick }: TopbarProps) {
  const { user } = useAuth()

  return (
    <header
      className={cn(
        'fixed top-0 right-0 z-30 flex h-16 items-center border-b border-border bg-card px-6 transition-all duration-300',
        sidebarCollapsed ? 'left-[68px]' : 'left-[260px]',
      )}
    >
      <button
        className="mr-4 flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted md:hidden"
        onClick={onMenuClick}
        aria-label="Toggle menu"
      >
        <Menu className="size-5" />
      </button>

      <div className="relative mr-auto max-w-md flex-1">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search projects, investors..."
          className="h-10 rounded-xl border-border bg-muted pl-10 text-sm"
        />
      </div>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
          <Bell className="size-5" />
          <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-accent" />
          <span className="sr-only">Notifications</span>
        </Button>
        <div className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
          {user?.name?.charAt(0) || 'U'}
        </div>
      </div>
    </header>
  )
}

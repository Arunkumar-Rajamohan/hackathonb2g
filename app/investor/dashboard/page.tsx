'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ProjectCard } from '@/components/project/project-card'
import { getProjects } from '@/lib/store'
import { useAuth } from '@/hooks/use-auth'
import { TrendingUp, FolderOpen, ShieldCheck, DollarSign, ArrowRight } from 'lucide-react'
import Link from 'next/link'

function formatCurrency(amount: number): string {
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`
  if (amount >= 1_000) return `$${(amount / 1_000).toFixed(0)}K`
  return `$${amount}`
}

const stats = [
  {
    title: 'Total Projects',
    value: '156',
    change: '+12%',
    icon: FolderOpen,
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    title: 'Verified Projects',
    value: '89',
    change: '+8%',
    icon: ShieldCheck,
    color: 'text-success',
    bg: 'bg-success/10',
  },
  {
    title: 'Total Funding',
    value: '$24.5M',
    change: '+23%',
    icon: DollarSign,
    color: 'text-accent',
    bg: 'bg-accent/10',
  },
  {
    title: 'Avg. Return',
    value: '18.2%',
    change: '+2.1%',
    icon: TrendingUp,
    color: 'text-warning',
    bg: 'bg-warning/10',
  },
]

export default function InvestorDashboard() {
  const { user } = useAuth()
  const projects = getProjects()
  const featuredProjects = projects.filter((p) => p.verified).slice(0, 3)

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Welcome back, {user?.name?.split(' ')[0] || 'Investor'}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Here is an overview of the platform activity and top verified projects.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title} className="border-border/60">
              <CardContent className="flex items-center gap-4 pt-0">
                <div className={`flex size-12 items-center justify-center rounded-xl ${stat.bg}`}>
                  <stat.icon className={`size-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-success">{stat.change} this month</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Featured Projects</h2>
            <p className="text-sm text-muted-foreground">Top verified projects seeking investment</p>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/investor/discover">
              View All <ArrowRight className="ml-1 size-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              {[
                { text: 'SolarGrid Africa reached 75% funding', time: '2 hours ago', dot: 'bg-success' },
                { text: 'New project submitted: FinBridge Micro-Lending', time: '5 hours ago', dot: 'bg-accent' },
                { text: 'AgriDrone Precision milestone completed', time: '1 day ago', dot: 'bg-primary' },
                { text: 'MediScan AI passed verification review', time: '2 days ago', dot: 'bg-warning' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <div className={`size-2 shrink-0 rounded-full ${item.dot}`} />
                  <p className="flex-1 text-sm text-foreground">{item.text}</p>
                  <span className="text-xs text-muted-foreground">{item.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

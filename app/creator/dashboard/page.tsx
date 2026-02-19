'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import {
  FolderOpen,
  ShieldCheck,
  DollarSign,
  Eye,
  Plus,
  X,
  Clock,
} from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { getProjectsByCreator } from '@/lib/store'
import { MilestoneTracker } from '@/components/project/milestone-tracker'

function formatCurrency(amount: number): string {
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`
  if (amount >= 1_000) return `$${(amount / 1_000).toFixed(0)}K`
  return `$${amount}`
}

export default function CreatorDashboard() {
  const { user } = useAuth()
  const [showNewProject, setShowNewProject] = useState(false)

  const projects = user ? getProjectsByCreator(user.id) : []
  const totalFunding = projects.reduce((sum, p) => sum + p.currentFunding, 0)
  const totalGoal = projects.reduce((sum, p) => sum + p.fundingGoal, 0)

  const stats = [
    {
      title: 'My Projects',
      value: projects.length.toString(),
      icon: FolderOpen,
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      title: 'Verified',
      value: projects.filter((p) => p.verified).length.toString(),
      icon: ShieldCheck,
      color: 'text-success',
      bg: 'bg-success/10',
    },
    {
      title: 'Total Raised',
      value: formatCurrency(totalFunding),
      icon: DollarSign,
      color: 'text-accent',
      bg: 'bg-accent/10',
    },
    {
      title: 'Total Views',
      value: '1,284',
      icon: Eye,
      color: 'text-warning',
      bg: 'bg-warning/10',
    },
  ]

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Creator Dashboard
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage your projects and track funding progress.
            </p>
          </div>
          <Button onClick={() => setShowNewProject(true)} className="gap-2">
            <Plus className="size-4" />
            New Project
          </Button>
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
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {showNewProject && (
          <Card className="border-2 border-primary/20">
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="text-base">Create New Project</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setShowNewProject(false)}>
                <X className="size-4" />
              </Button>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-foreground">Project Title</label>
                  <Input placeholder="Enter project title" className="h-10 rounded-xl" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-foreground">Category</label>
                  <Input placeholder="e.g., Clean Energy" className="h-10 rounded-xl" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-foreground">Funding Goal</label>
                  <Input placeholder="e.g., 1000000" type="number" className="h-10 rounded-xl" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-foreground">Timeline</label>
                  <Input placeholder="e.g., 2025 Q1 - 2026 Q4" className="h-10 rounded-xl" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-foreground">Description</label>
                <textarea
                  placeholder="Describe your project..."
                  className="min-h-24 rounded-xl border border-input bg-transparent px-3 py-2 text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-none"
                />
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowNewProject(false)}>Cancel</Button>
                <Button>Submit Project</Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div>
          <h2 className="text-lg font-semibold text-foreground">My Projects</h2>
          <p className="text-sm text-muted-foreground">Track progress and manage your submissions.</p>
        </div>

        {projects.length > 0 ? (
          <div className="flex flex-col gap-4">
            {projects.map((project) => {
              const fundingPercent = Math.round(
                (project.currentFunding / project.fundingGoal) * 100,
              )
              const completedMs = project.milestones.filter((m) => m.completed).length

              return (
                <Card key={project.id} className="border-border/60">
                  <CardContent className="pt-6">
                    <div className="flex flex-col gap-6 lg:flex-row">
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
                              {project.verified && (
                                <Badge className="bg-success text-success-foreground">
                                  <ShieldCheck className="mr-1 size-3" />
                                  Verified
                                </Badge>
                              )}
                            </div>
                            <Badge variant="secondary" className="mt-1">{project.category}</Badge>
                          </div>
                        </div>
                        <p className="mt-3 text-sm text-muted-foreground line-clamp-2">{project.description}</p>

                        <div className="mt-4 flex flex-col gap-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Funding</span>
                            <span className="font-semibold text-foreground">
                              {formatCurrency(project.currentFunding)} / {formatCurrency(project.fundingGoal)} ({fundingPercent}%)
                            </span>
                          </div>
                          <Progress value={fundingPercent} className="h-2" />
                        </div>

                        <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="size-3.5" />
                          <span>{project.timeline}</span>
                        </div>
                      </div>

                      <div className="w-full border-t pt-4 lg:w-64 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                        <p className="mb-3 text-sm font-medium text-foreground">
                          Milestones ({completedMs}/{project.milestones.length})
                        </p>
                        <MilestoneTracker milestones={project.milestones.slice(0, 3)} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        ) : (
          <Card className="border-border/60">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <FolderOpen className="size-12 text-muted-foreground/30" />
              <p className="mt-4 text-lg font-medium text-foreground">No projects yet</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Create your first project to start attracting investors.
              </p>
              <Button className="mt-4" onClick={() => setShowNewProject(true)}>
                <Plus className="mr-2 size-4" />
                Create Project
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}

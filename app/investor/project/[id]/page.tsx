'use client'

import { use } from 'react'
import Link from 'next/link'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { MilestoneTracker } from '@/components/project/milestone-tracker'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import {
  ArrowLeft,
  ShieldCheck,
  Clock,
  FileText,
  MessageCircle,
  DollarSign,
  User,
  Star,
} from 'lucide-react'
import { getProjectById } from '@/lib/store'
import { mockUsers } from '@/lib/mock-data'

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  return <ProjectDetailContent id={id} />
}

function ProjectDetailContent({ id }: { id: string }) {
  const project = getProjectById(id)

  if (!project) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center py-20">
          <p className="text-lg font-medium text-foreground">Project not found</p>
          <Button variant="outline" asChild className="mt-4">
            <Link href="/investor/discover">
              <ArrowLeft className="mr-2 size-4" />
              Back to Projects
            </Link>
          </Button>
        </div>
      </DashboardLayout>
    )
  }

  const creator = mockUsers.find((u) => u.id === project.creatorId)
  const fundingPercent = Math.round((project.currentFunding / project.fundingGoal) * 100)
  const completedMilestones = project.milestones.filter((m) => m.completed).length

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/investor/discover">
              <ArrowLeft className="size-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{project.title}</h1>
            <div className="mt-1 flex items-center gap-2">
              <Badge variant="secondary">{project.category}</Badge>
              {project.verified && (
                <Badge className="bg-success text-success-foreground">
                  <ShieldCheck className="mr-1 size-3" />
                  Verified
                </Badge>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <Card className="border-border/60">
              <CardHeader>
                <CardTitle className="text-base">Project Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed text-muted-foreground">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/60">
              <CardHeader>
                <CardTitle className="text-base">Funding Progress</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-3xl font-bold text-foreground">{formatCurrency(project.currentFunding)}</p>
                    <p className="text-sm text-muted-foreground">raised of {formatCurrency(project.fundingGoal)} goal</p>
                  </div>
                  <p className="text-2xl font-bold text-primary">{fundingPercent}%</p>
                </div>
                <Progress value={fundingPercent} className="h-3" />
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="size-4" />
                  <span>Timeline: {project.timeline}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/60">
              <CardHeader>
                <CardTitle className="text-base">
                  Milestones ({completedMilestones}/{project.milestones.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <MilestoneTracker milestones={project.milestones} />
              </CardContent>
            </Card>

            <Card className="border-border/60">
              <CardHeader>
                <CardTitle className="text-base">Supporting Documents</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-3">
                  {project.documents.map((doc) => (
                    <div
                      key={doc}
                      className="flex items-center justify-between rounded-lg border border-border bg-muted/50 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="size-5 text-primary" />
                        <span className="text-sm font-medium text-foreground">{doc}</span>
                      </div>
                      <Button variant="ghost" size="sm" className="text-xs">
                        View
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col gap-6">
            <Card className="border-border/60">
              <CardContent className="flex flex-col gap-4 pt-6">
                <Button className="h-12 rounded-xl text-base">
                  <DollarSign className="mr-2 size-5" />
                  Reserve Stake
                </Button>
                <Button variant="outline" className="h-12 rounded-xl text-base">
                  <MessageCircle className="mr-2 size-5" />
                  Message Initiator
                </Button>
              </CardContent>
            </Card>

            {creator && (
              <Card className="border-border/60">
                <CardHeader>
                  <CardTitle className="text-base">Creator Profile</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                      {creator.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{creator.name}</p>
                      <p className="text-sm text-muted-foreground">{creator.organization}</p>
                    </div>
                  </div>
                  {creator.bio && (
                    <p className="text-sm text-muted-foreground">{creator.bio}</p>
                  )}
                  <div className="flex items-center justify-between rounded-lg bg-muted/50 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Star className="size-4 text-warning" />
                      <span className="text-sm font-medium text-foreground">Credibility Score</span>
                    </div>
                    <span className="text-lg font-bold text-foreground">{creator.credibilityScore}/100</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="size-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      Member since {new Date(creator.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </span>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

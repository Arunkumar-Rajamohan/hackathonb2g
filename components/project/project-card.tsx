'use client'

import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ShieldCheck, Clock, FileText, Heart } from 'lucide-react'
import type { Project } from '@/lib/types'

function formatCurrency(amount: number): string {
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`
  if (amount >= 1_000) return `$${(amount / 1_000).toFixed(0)}K`
  return `$${amount}`
}

export function ProjectCard({ project }: { project: Project }) {
  const fundingPercent = Math.round((project.currentFunding / project.fundingGoal) * 100)

  return (
    <Card className="group overflow-hidden border-border/60 shadow-sm transition-shadow hover:shadow-md">
      <div className="relative h-44 overflow-hidden bg-muted">
        <div className="flex size-full items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
          <span className="text-4xl font-bold text-primary/20">{project.title.charAt(0)}</span>
        </div>
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge variant="secondary" className="bg-card/90 text-foreground backdrop-blur-sm">
            {project.category}
          </Badge>
          {project.verified && (
            <Badge className="bg-success text-success-foreground">
              <ShieldCheck className="mr-1 size-3" />
              Verified
            </Badge>
          )}
        </div>
      </div>
      <CardContent className="flex flex-col gap-4 pt-4">
        <div>
          <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
            {project.description}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Funding Progress</span>
            <span className="font-semibold text-foreground">{fundingPercent}%</span>
          </div>
          <Progress value={fundingPercent} className="h-2" />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{formatCurrency(project.currentFunding)} raised</span>
            <span>Goal: {formatCurrency(project.fundingGoal)}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="size-3.5" />
          <span>{project.timeline}</span>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1 text-xs" asChild>
            <Link href={`/investor/project/${project.id}`}>
              <FileText className="mr-1 size-3.5" />
              Details
            </Link>
          </Button>
          <Button size="sm" className="flex-1 text-xs">
            <Heart className="mr-1 size-3.5" />
            Show Interest
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

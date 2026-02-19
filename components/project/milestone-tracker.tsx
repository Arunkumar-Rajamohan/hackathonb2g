import { CheckCircle2, Circle } from 'lucide-react'
import type { Milestone } from '@/lib/types'
import { cn } from '@/lib/utils'

export function MilestoneTracker({ milestones }: { milestones: Milestone[] }) {
  return (
    <div className="flex flex-col gap-0">
      {milestones.map((milestone, i) => (
        <div key={milestone.id} className="flex gap-4">
          <div className="flex flex-col items-center">
            {milestone.completed ? (
              <CheckCircle2 className="size-6 shrink-0 text-success" />
            ) : (
              <Circle className="size-6 shrink-0 text-muted-foreground/40" />
            )}
            {i < milestones.length - 1 && (
              <div
                className={cn(
                  'mt-1 w-0.5 flex-1',
                  milestone.completed ? 'bg-success' : 'bg-border',
                )}
              />
            )}
          </div>
          <div className="pb-6">
            <p
              className={cn(
                'text-sm font-medium',
                milestone.completed ? 'text-foreground' : 'text-muted-foreground',
              )}
            >
              {milestone.title}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {milestone.dueDate}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  Upload,
  User,
  Building,
  FileText,
  Star,
  CheckCircle2,
  Circle,
  AlertCircle,
} from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { cn } from '@/lib/utils'

interface VerificationStep {
  id: string
  title: string
  description: string
  icon: React.ElementType
  completed: boolean
}

export default function VerificationPage() {
  const { user } = useAuth()
  const [uploading, setUploading] = useState(false)

  const steps: VerificationStep[] = [
    {
      id: 'personal',
      title: 'Personal Information',
      description: 'Full name, contact details, and identification',
      icon: User,
      completed: true,
    },
    {
      id: 'organization',
      title: 'Organization Details',
      description: 'Company name, registration, and address',
      icon: Building,
      completed: true,
    },
    {
      id: 'documents',
      title: 'Document Upload',
      description: 'Business license, ID verification, and certifications',
      icon: FileText,
      completed: false,
    },
    {
      id: 'portfolio',
      title: 'Portfolio',
      description: 'Past projects and track record',
      icon: Star,
      completed: false,
    },
  ]

  const completedCount = steps.filter((s) => s.completed).length
  const completionPercent = Math.round((completedCount / steps.length) * 100)

  const handleUpload = () => {
    setUploading(true)
    setTimeout(() => setUploading(false), 2000)
  }

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Verification</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Complete your verification to increase credibility and attract more investors.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <Card className="border-border/60">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base">Profile Completion</CardTitle>
                    <CardDescription>Complete all steps to get verified</CardDescription>
                  </div>
                  <Badge
                    variant={completionPercent === 100 ? 'default' : 'secondary'}
                    className={completionPercent === 100 ? 'bg-success text-success-foreground' : ''}
                  >
                    {completionPercent}% Complete
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Progress value={completionPercent} className="h-3" />
              </CardContent>
            </Card>

            {steps.map((step) => (
              <Card key={step.id} className={cn('border-border/60', step.completed && 'border-success/30 bg-success/5')}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      'flex size-10 shrink-0 items-center justify-center rounded-xl',
                      step.completed ? 'bg-success/10' : 'bg-muted',
                    )}>
                      {step.completed ? (
                        <CheckCircle2 className="size-5 text-success" />
                      ) : (
                        <step.icon className="size-5 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground">{step.title}</h3>
                        {step.completed && (
                          <Badge className="bg-success text-success-foreground text-xs">Completed</Badge>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>

                      {step.id === 'personal' && step.completed && (
                        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                          <div className="rounded-lg bg-muted/50 px-4 py-2">
                            <p className="text-xs text-muted-foreground">Full Name</p>
                            <p className="text-sm font-medium text-foreground">{user?.name}</p>
                          </div>
                          <div className="rounded-lg bg-muted/50 px-4 py-2">
                            <p className="text-xs text-muted-foreground">Email</p>
                            <p className="text-sm font-medium text-foreground">{user?.email}</p>
                          </div>
                        </div>
                      )}

                      {step.id === 'organization' && step.completed && (
                        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                          <div className="rounded-lg bg-muted/50 px-4 py-2">
                            <p className="text-xs text-muted-foreground">Organization</p>
                            <p className="text-sm font-medium text-foreground">{user?.organization || 'Not set'}</p>
                          </div>
                          <div className="rounded-lg bg-muted/50 px-4 py-2">
                            <p className="text-xs text-muted-foreground">Role</p>
                            <p className="text-sm font-medium capitalize text-foreground">{user?.role}</p>
                          </div>
                        </div>
                      )}

                      {step.id === 'documents' && !step.completed && (
                        <div className="mt-4">
                          <div
                            className="flex cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed border-border px-6 py-8 text-center transition-colors hover:border-primary/30 hover:bg-muted/50"
                            onClick={handleUpload}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => e.key === 'Enter' && handleUpload()}
                          >
                            <Upload className={cn('size-8', uploading ? 'animate-bounce text-primary' : 'text-muted-foreground')} />
                            <div>
                              <p className="text-sm font-medium text-foreground">
                                {uploading ? 'Uploading...' : 'Click to upload documents'}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                PDF, JPG, or PNG (max 10MB each)
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      {step.id === 'portfolio' && !step.completed && (
                        <div className="mt-4 flex flex-col gap-3">
                          <Input placeholder="Project name" className="h-10 rounded-xl" />
                          <Input placeholder="Project URL or description" className="h-10 rounded-xl" />
                          <Button variant="outline" size="sm" className="w-fit">
                            Add Portfolio Item
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Button className="h-12 rounded-xl" disabled={completionPercent < 100}>
              Submit for Verification
            </Button>
          </div>

          <div className="flex flex-col gap-6">
            <Card className="border-border/60">
              <CardHeader>
                <CardTitle className="text-base">Trust Score</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center gap-4">
                <div className="relative flex size-32 items-center justify-center">
                  <svg className="size-full -rotate-90" viewBox="0 0 128 128">
                    <circle cx="64" cy="64" r="56" fill="none" stroke="currentColor" strokeWidth="8" className="text-muted" />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      strokeDasharray={`${((user?.credibilityScore || 0) / 100) * 352} 352`}
                      strokeLinecap="round"
                      className="text-primary"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-3xl font-bold text-foreground">{user?.credibilityScore || 0}</span>
                    <span className="text-xs text-muted-foreground">out of 100</span>
                  </div>
                </div>
                <div className="w-full">
                  <div className="flex items-center justify-between py-2 text-sm">
                    <span className="text-muted-foreground">Profile Complete</span>
                    <span className="font-medium text-foreground">{completionPercent}%</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-border py-2 text-sm">
                    <span className="text-muted-foreground">Verification Status</span>
                    <Badge variant={user?.verified ? 'default' : 'secondary'} className={user?.verified ? 'bg-success text-success-foreground' : ''}>
                      {user?.verified ? 'Verified' : 'Pending'}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/60">
              <CardHeader>
                <CardTitle className="text-base">Verification Tips</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {[
                  'Upload high-quality scanned documents',
                  'Ensure all information matches official records',
                  'Include past project references for higher scores',
                  'Respond promptly to verification requests',
                ].map((tip) => (
                  <div key={tip} className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 size-4 shrink-0 text-accent" />
                    <p className="text-sm text-muted-foreground">{tip}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

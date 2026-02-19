'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import {
  User,
  Mail,
  Building,
  ShieldCheck,
  Star,
  Calendar,
  Pencil,
} from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'

export default function ProfilePage() {
  const { user } = useAuth()

  if (!user) return null

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Profile</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            View and manage your account information.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="border-border/60 lg:col-span-1">
            <CardContent className="flex flex-col items-center gap-4 pt-6">
              <div className="flex size-24 items-center justify-center rounded-full bg-primary/10 text-3xl font-bold text-primary">
                {user.name.charAt(0)}
              </div>
              <div className="text-center">
                <h2 className="text-xl font-bold text-foreground">{user.name}</h2>
                <Badge variant="secondary" className="mt-1 capitalize">{user.role}</Badge>
              </div>
              {user.bio && (
                <p className="text-center text-sm text-muted-foreground">{user.bio}</p>
              )}
              <div className="flex w-full flex-col gap-3 border-t border-border pt-4">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="size-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{user.email}</span>
                </div>
                {user.organization && (
                  <div className="flex items-center gap-3 text-sm">
                    <Building className="size-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{user.organization}</span>
                  </div>
                )}
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="size-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    Joined {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <ShieldCheck className={`size-4 ${user.verified ? 'text-success' : 'text-muted-foreground'}`} />
                  <span className={user.verified ? 'text-success' : 'text-muted-foreground'}>
                    {user.verified ? 'Verified Account' : 'Not Verified'}
                  </span>
                </div>
              </div>

              <div className="flex w-full flex-col gap-2 border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="size-4 text-warning" />
                    <span className="text-sm font-medium text-foreground">Credibility Score</span>
                  </div>
                  <span className="text-lg font-bold text-foreground">{user.credibilityScore}</span>
                </div>
                <Progress value={user.credibilityScore} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/60 lg:col-span-2">
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="text-base">Edit Profile</CardTitle>
              <Button variant="outline" size="sm" className="gap-2">
                <Pencil className="size-3.5" />
                Save Changes
              </Button>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-foreground">Full Name</label>
                  <Input defaultValue={user.name} className="h-10 rounded-xl" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-foreground">Email</label>
                  <Input defaultValue={user.email} type="email" className="h-10 rounded-xl" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-foreground">Organization</label>
                  <Input defaultValue={user.organization || ''} className="h-10 rounded-xl" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-foreground">Role</label>
                  <Input defaultValue={user.role} disabled className="h-10 rounded-xl capitalize opacity-60" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-foreground">Bio</label>
                <textarea
                  defaultValue={user.bio || ''}
                  className="min-h-24 rounded-xl border border-input bg-transparent px-3 py-2 text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-none"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}

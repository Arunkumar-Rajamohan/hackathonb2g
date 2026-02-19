'use client'

import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Bell, Shield, Globe, Palette, Trash2 } from 'lucide-react'

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your account preferences and platform settings.
          </p>
        </div>

        <Card className="border-border/60">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                <Bell className="size-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-base">Notifications</CardTitle>
                <CardDescription>Configure how you receive alerts</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="email-notifications" className="flex flex-col gap-1">
                <span className="text-sm font-medium">Email Notifications</span>
                <span className="text-xs text-muted-foreground">Receive updates via email</span>
              </Label>
              <Switch id="email-notifications" defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <Label htmlFor="project-updates" className="flex flex-col gap-1">
                <span className="text-sm font-medium">Project Updates</span>
                <span className="text-xs text-muted-foreground">Get notified about milestone changes</span>
              </Label>
              <Switch id="project-updates" defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <Label htmlFor="funding-alerts" className="flex flex-col gap-1">
                <span className="text-sm font-medium">Funding Alerts</span>
                <span className="text-xs text-muted-foreground">Alerts when funding targets are reached</span>
              </Label>
              <Switch id="funding-alerts" defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <Label htmlFor="marketing" className="flex flex-col gap-1">
                <span className="text-sm font-medium">Marketing Emails</span>
                <span className="text-xs text-muted-foreground">Receive promotional content</span>
              </Label>
              <Switch id="marketing" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-accent/10">
                <Shield className="size-5 text-accent" />
              </div>
              <div>
                <CardTitle className="text-base">Security</CardTitle>
                <CardDescription>Manage your account security</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-foreground">Current Password</label>
              <Input type="password" placeholder="Enter current password" className="h-10 rounded-xl" />
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-foreground">New Password</label>
                <Input type="password" placeholder="New password" className="h-10 rounded-xl" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-foreground">Confirm Password</label>
                <Input type="password" placeholder="Confirm password" className="h-10 rounded-xl" />
              </div>
            </div>
            <Button variant="outline" className="w-fit">Update Password</Button>
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-muted">
                <Globe className="size-5 text-muted-foreground" />
              </div>
              <div>
                <CardTitle className="text-base">Preferences</CardTitle>
                <CardDescription>Language and display options</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-foreground">Language</label>
                <Input defaultValue="English" className="h-10 rounded-xl" readOnly />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-foreground">Timezone</label>
                <Input defaultValue="UTC (GMT+0)" className="h-10 rounded-xl" readOnly />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-destructive/30">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-destructive/10">
                <Trash2 className="size-5 text-destructive" />
              </div>
              <div>
                <CardTitle className="text-base text-destructive">Danger Zone</CardTitle>
                <CardDescription>Irreversible account actions</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Delete Account</p>
                <p className="text-xs text-muted-foreground">Permanently remove your account and all data</p>
              </div>
              <Button variant="destructive" size="sm">Delete Account</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

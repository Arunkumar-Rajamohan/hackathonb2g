'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/use-auth'
import { Link2 } from 'lucide-react'

export default function HomePage() {
  const { isAuthenticated, user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated && user) {
      router.push(user.role === 'investor' ? '/investor/dashboard' : '/creator/dashboard')
    }
  }, [isAuthenticated, user, router])

  if (isAuthenticated) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="size-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6">
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-primary">
          <Link2 className="size-8 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground">
            TruStLink
          </h1>
          <p className="mt-2 max-w-md text-lg text-muted-foreground">
            The global networking platform connecting project initiators with trusted investors.
          </p>
        </div>
        <div className="flex gap-4">
          <a
            href="/auth/login"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-8 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Sign In
          </a>
          <a
            href="/auth/signup"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-card px-8 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Create Account
          </a>
        </div>
      </div>
    </div>
  )
}

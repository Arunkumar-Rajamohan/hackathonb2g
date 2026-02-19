'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Link2, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { login, loginAsDemoUser } from '@/lib/store'
import type { UserRole } from '@/lib/types'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    await new Promise((r) => setTimeout(r, 600))

    const user = login(email, password)
    if (user) {
      router.push(user.role === 'investor' ? '/investor/dashboard' : '/creator/dashboard')
    } else {
      setError('Invalid credentials. Try a demo account below.')
    }
    setLoading(false)
  }

  const handleDemo = (role: UserRole) => {
    const user = loginAsDemoUser(role)
    router.push(user.role === 'investor' ? '/investor/dashboard' : '/creator/dashboard')
  }

  return (
    <div className="flex min-h-screen">
      <div className="hidden w-1/2 flex-col justify-between bg-primary p-12 lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary-foreground/20">
            <Link2 className="size-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-primary-foreground">TruStLink</span>
        </div>
        <div>
          <h1 className="text-balance text-4xl font-bold leading-tight text-primary-foreground">
            Connect, Verify, Invest
          </h1>
          <p className="mt-4 max-w-md text-lg text-primary-foreground/70">
            The trusted platform for initiators and investors to build partnerships backed by transparency and verified credentials.
          </p>
        </div>
        <p className="text-sm text-primary-foreground/50">
          Trusted by 2,500+ investors and 800+ project creators worldwide.
        </p>
      </div>

      <div className="flex flex-1 items-center justify-center p-6">
        <Card className="w-full max-w-md border-0 shadow-none lg:border lg:shadow-sm">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-primary lg:hidden">
              <Link2 className="size-6 text-primary-foreground" />
            </div>
            <CardTitle className="text-2xl">Welcome back</CardTitle>
            <CardDescription>Sign in to your TruStLink account</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              {error && (
                <div className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  {error}
                </div>
              )}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 rounded-xl"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="password" className="text-sm font-medium text-foreground">
                  Password
                </label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-11 rounded-xl pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              <Button type="submit" className="h-11 rounded-xl" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs text-muted-foreground">Or try a demo</span>
              <div className="h-px flex-1 bg-border" />
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="h-11 flex-1 rounded-xl"
                onClick={() => handleDemo('investor')}
              >
                Demo Investor
              </Button>
              <Button
                variant="outline"
                className="h-11 flex-1 rounded-xl"
                onClick={() => handleDemo('creator')}
              >
                Demo Creator
              </Button>
            </div>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              {"Don't have an account? "}
              <Link href="/auth/signup" className="font-medium text-primary hover:underline">
                Sign up
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

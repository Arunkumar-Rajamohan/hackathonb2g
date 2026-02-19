import { NextResponse } from 'next/server'
import { mockUsers } from '@/lib/mock-data'

export async function POST(request: Request) {
  const body = await request.json()
  const { email } = body

  const user = mockUsers.find((u) => u.email === email)

  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 })
  }

  return NextResponse.json({
    user,
    token: `mock-jwt-${user.id}-${Date.now()}`,
  })
}

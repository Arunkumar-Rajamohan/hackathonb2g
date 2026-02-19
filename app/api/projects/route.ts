import { NextResponse } from 'next/server'
import { mockProjects } from '@/lib/mock-data'

export async function GET() {
  return NextResponse.json({ projects: mockProjects })
}

export async function POST(request: Request) {
  const body = await request.json()

  const newProject = {
    id: `p${Date.now()}`,
    ...body,
    currentFunding: 0,
    verified: false,
    milestones: [],
    documents: [],
    tags: [],
    createdAt: new Date().toISOString(),
  }

  return NextResponse.json({ project: newProject }, { status: 201 })
}

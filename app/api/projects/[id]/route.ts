import { NextResponse } from 'next/server'
import { mockProjects } from '@/lib/mock-data'

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = mockProjects.find((p) => p.id === id)

  if (!project) {
    return NextResponse.json({ error: 'Project not found' }, { status: 404 })
  }

  return NextResponse.json({ project })
}

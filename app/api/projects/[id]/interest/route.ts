import { NextResponse } from 'next/server'

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await request.json()

  const interest = {
    projectId: id,
    investorId: body.investorId,
    timestamp: new Date().toISOString(),
  }

  return NextResponse.json({ interest }, { status: 201 })
}

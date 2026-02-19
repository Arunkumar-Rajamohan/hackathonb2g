import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const body = await request.json()

  return NextResponse.json({
    status: 'submitted',
    userId: body.userId,
    submittedAt: new Date().toISOString(),
    message: 'Verification request submitted successfully. Review typically takes 2-3 business days.',
  })
}

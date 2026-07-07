import { MOCK_POSTS } from "@/data/posts"
import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json(MOCK_POSTS)
}

export async function POST(request: Request) {
  const body = await request.json()
  return NextResponse.json({ ...body, id: `post-${Date.now()}`, createdAt: new Date().toISOString() })
}

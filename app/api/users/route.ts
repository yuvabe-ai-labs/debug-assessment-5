import { MOCK_USER } from "@/data/users"
import { NextResponse } from "next/server"

let currentUser = { ...MOCK_USER }

export async function GET() {
  return NextResponse.json(currentUser)
}

export async function PATCH(request: Request) {
  const body = await request.json()
  currentUser = { ...currentUser, ...body }
  return NextResponse.json(currentUser)
}

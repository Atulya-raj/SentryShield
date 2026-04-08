import { NextResponse } from "next/server"
import { MOCK_SECURITY_SCORE } from "@/lib/mock-data"

export async function GET() {
  return NextResponse.json(MOCK_SECURITY_SCORE)
}

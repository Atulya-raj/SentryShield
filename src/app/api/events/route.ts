import { NextResponse } from "next/server"
import { MOCK_EVENTS } from "@/lib/mock-data"

export async function GET() {
  return NextResponse.json(MOCK_EVENTS)
}

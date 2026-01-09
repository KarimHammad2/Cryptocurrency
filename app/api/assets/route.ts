import { NextResponse } from "next/server"
import { fetchTopAssets } from "@/lib/crypto-api"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

export async function GET() {
  try {
    console.log("[v0] API Route: Fetching assets")
    const assets = await fetchTopAssets(50)
    console.log("[v0] API Route: Returning", assets.length, "assets")
    return NextResponse.json(assets)
  } catch (error) {
    console.error("[v0] API Route error:", error)
    return NextResponse.json({ error: "Failed to fetch assets" }, { status: 500 })
  }
}

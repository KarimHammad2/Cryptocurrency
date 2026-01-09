import { NextResponse } from "next/server"
import { fetchHistoricalData } from "@/lib/crypto-api"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const symbol = searchParams.get("symbol")
    const rawInterval = searchParams.get("interval")
    const interval = rawInterval === "1h" || rawInterval === "4h" || rawInterval === "1d" ? rawInterval : "1d"

    if (!symbol) {
      return NextResponse.json({ error: "Symbol is required" }, { status: 400 })
    }

    let days = 7
    if (interval === "1h") {
      days = 7
    } else if (interval === "4h") {
      days = 14
    } else if (interval === "1d") {
      days = 30
    }

    console.log("[v0] OHLCV Route: Fetching data for", symbol, "interval:", interval, "days:", days)
    const data = await fetchHistoricalData(symbol, days)

    const ohlcvData = data.map((item) => ({
      // Lightweight-charts expects whole-second UTC timestamps
      timestamp: Math.floor(new Date(item.date).getTime() / 1000),
      open: item.open,
      high: item.high,
      low: item.low,
      close: item.close,
      volume: item.volume,
    }))

    console.log("[v0] OHLCV Route: Returning", ohlcvData.length, "data points")
    return NextResponse.json(ohlcvData)
  } catch (error) {
    console.error("[v0] Error fetching OHLCV:", error)
    return NextResponse.json({ error: "Failed to fetch OHLCV data" }, { status: 500 })
  }
}

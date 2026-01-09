import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { fetchAssetBySymbol, fetchHistoricalData, getFallbackAsset } from "@/lib/crypto-api"
import { Header } from "@/components/header"
import { AssetInfo } from "@/components/asset-info"
import { ChartContainer } from "@/components/chart-container"
import { Button } from "@/components/ui/button"
import { notFound } from "next/navigation"

export const revalidate = 30

export default async function AssetPage({
  params,
}: {
  params: Promise<{
    symbol: string
  }>
}) {
  const { symbol: rawSymbol } = await params
  const symbol = rawSymbol?.toUpperCase()

  if (!symbol) {
    notFound()
  }

  const asset = (await fetchAssetBySymbol(symbol)) ?? getFallbackAsset(symbol)

  // Fetch initial historical data
  const historicalData = await fetchHistoricalData(symbol, 7)
  
  // Convert to OHLCV format
  const ohlcvData = historicalData.map((item) => ({
    timestamp: Math.floor(new Date(item.date).getTime() / 1000),
    open: item.open,
    high: item.high,
    low: item.low,
    close: item.close,
    volume: item.volume,
  }))

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Link href="/">
          <Button variant="ghost" className="mb-6 gap-2 text-muted-foreground hover:text-foreground">
            <ChevronLeft className="h-4 w-4" />
            Back to Markets
          </Button>
        </Link>

        <div className="space-y-8">
          <AssetInfo asset={asset} />
          <ChartContainer symbol={symbol.toUpperCase()} initialData={ohlcvData} initialInterval="1d" />
        </div>
      </main>
    </div>
  )
}

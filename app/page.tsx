import { fetchTopAssets } from "@/lib/crypto-api"
import { Header } from "@/components/header"
import { MarketStats } from "@/components/market-stats"
import { CryptoTable } from "@/components/crypto-table"

export const revalidate = 30

export default async function HomePage() {
  const assets = await fetchTopAssets(50)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 space-y-2">
          <h1 className="text-4xl font-bold text-balance text-foreground">Cryptocurrency Market</h1>
          <p className="text-muted-foreground">
            Track real-time prices, market caps, and 24-hour changes for the top cryptocurrencies
          </p>
        </div>

        <div className="space-y-6">
          <MarketStats assets={assets} />
          <CryptoTable initialAssets={assets} />
        </div>
      </main>
    </div>
  )
}

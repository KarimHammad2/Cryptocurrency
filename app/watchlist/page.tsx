"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Star } from "lucide-react"
import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useWatchlist } from "@/hooks/use-watchlist"
import type { CryptoData } from "@/lib/crypto-api"

export default function WatchlistPage() {
  const { watchlist, toggle } = useWatchlist()
  const [assets, setAssets] = useState<CryptoData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchWatchlistAssets = async () => {
      if (watchlist.length === 0) {
        setIsLoading(false)
        return
      }

      try {
        const response = await fetch("/api/assets")
        if (response.ok) {
          const allAssets = await response.json()
          const filtered = allAssets.filter((asset: CryptoData) => watchlist.includes(asset.symbol))
          setAssets(filtered)
        }
      } catch (error) {
        console.error("Failed to fetch watchlist assets:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchWatchlistAssets()

    const interval = setInterval(fetchWatchlistAssets, 30000)
    return () => clearInterval(interval)
  }, [watchlist])

  const formatPrice = (price: number) => {
    if (price >= 1) {
      return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    }
    return `$${price.toFixed(6)}`
  }

  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) return `$${(marketCap / 1e12).toFixed(2)}T`
    if (marketCap >= 1e9) return `$${(marketCap / 1e9).toFixed(2)}B`
    if (marketCap >= 1e6) return `$${(marketCap / 1e6).toFixed(2)}M`
    return `$${marketCap.toLocaleString()}`
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 space-y-2">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Star className="h-6 w-6 fill-primary text-primary" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-balance text-foreground">Your Watchlist</h1>
              <p className="text-muted-foreground">Track your favorite cryptocurrencies in one place</p>
            </div>
          </div>
        </div>

        {isLoading ? (
          <Card className="border-border bg-card p-12">
            <div className="flex items-center justify-center">
              <p className="text-muted-foreground">Loading watchlist...</p>
            </div>
          </Card>
        ) : watchlist.length === 0 ? (
          <Card className="border-border bg-card p-12">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <Star className="h-8 w-8 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-foreground">Your watchlist is empty</h3>
                <p className="text-muted-foreground">
                  Start tracking cryptocurrencies by clicking the star icon on any asset
                </p>
              </div>
              <Link href="/">
                <Button className="mt-4">Browse Markets</Button>
              </Link>
            </div>
          </Card>
        ) : (
          <Card className="overflow-hidden border-border bg-card">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-border bg-secondary/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Name
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Price
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      24h Change
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Market Cap
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Remove
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {assets.map((asset) => (
                    <tr key={asset.symbol} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-4 py-4">
                        <Link href={`/asset/${asset.symbol}`} className="flex items-center gap-3 hover:text-primary">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 font-mono text-xs font-bold text-primary">
                            {asset.symbol.substring(0, 2)}
                          </div>
                          <div>
                            <div className="font-semibold text-foreground">{asset.symbol}</div>
                            <div className="text-xs text-muted-foreground">{asset.name}</div>
                          </div>
                        </Link>
                      </td>
                      <td className="px-4 py-4 text-right font-mono text-sm font-medium text-foreground">
                        {formatPrice(asset.price)}
                      </td>
                      <td className="px-4 py-4 text-right font-mono text-sm font-medium">
                        <span className={asset.change >= 0 ? "text-success" : "text-destructive"}>
                          {asset.change >= 0 ? "+" : ""}
                          {asset.change.toFixed(2)}%
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right font-mono text-sm text-foreground">
                        {formatMarketCap(asset.marketCap)}
                      </td>
                      <td className="px-4 py-4 text-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggle(asset.symbol)}
                          className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </main>
    </div>
  )
}

function X({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

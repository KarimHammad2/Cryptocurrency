"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Star } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useWatchlist } from "@/hooks/use-watchlist"
import type { CryptoData } from "@/lib/crypto-api"

interface CryptoTableProps {
  initialAssets: CryptoData[]
}

export function CryptoTable({ initialAssets }: CryptoTableProps) {
  const [assets, setAssets] = useState<CryptoData[]>(initialAssets)
  const { isWatched, toggle } = useWatchlist()

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const response = await fetch("/api/assets")
        if (response.ok) {
          const data = await response.json()
          setAssets(data)
        }
      } catch (error) {
        console.error("Failed to refresh assets:", error)
      }
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  const formatPrice = (price: number) => {
    if (price >= 1) {
      return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    }
    return `$${price.toFixed(6)}`
  }

  const formatMarketCap = (marketCap: number) => {
    if (marketCap >= 1e12) {
      return `$${(marketCap / 1e12).toFixed(2)}T`
    }
    if (marketCap >= 1e9) {
      return `$${(marketCap / 1e9).toFixed(2)}B`
    }
    if (marketCap >= 1e6) {
      return `$${(marketCap / 1e6).toFixed(2)}M`
    }
    return `$${marketCap.toLocaleString()}`
  }

  return (
    <Card className="overflow-hidden border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-border bg-secondary/50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Rank
              </th>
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
                Watch
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {assets.map((asset) => (
              <tr key={asset.symbol} className="hover:bg-secondary/30 transition-colors">
                <td className="px-4 py-4 text-sm text-muted-foreground">{asset.rank}</td>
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
                  <Button variant="ghost" size="sm" onClick={() => toggle(asset.symbol)} className="h-8 w-8 p-0">
                    <Star
                      className={`h-4 w-4 ${isWatched(asset.symbol) ? "fill-primary text-primary" : "text-muted-foreground"}`}
                    />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

"use client"

import { Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useWatchlist } from "@/hooks/use-watchlist"
import type { CryptoData } from "@/lib/crypto-api"

interface AssetInfoProps {
  asset: CryptoData
}

export function AssetInfo({ asset }: AssetInfoProps) {
  const { isWatched, toggle } = useWatchlist()

  const formatPrice = (price: number) => {
    if (price >= 1) {
      return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    }
    return `$${price.toFixed(6)}`
  }

  const formatLarge = (num: number) => {
    if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`
    return `$${num.toLocaleString()}`
  }

  const formatSupply = (num: number) => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`
    if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`
    if (num >= 1e3) return `${(num / 1e3).toFixed(2)}K`
    return num.toLocaleString()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 font-mono text-lg font-bold text-primary">
              {asset.symbol.substring(0, 2)}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{asset.name}</h1>
              <p className="text-lg text-muted-foreground">{asset.symbol}</p>
            </div>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold text-foreground">{formatPrice(asset.price)}</span>
            <span className={`text-xl font-semibold ${asset.change >= 0 ? "text-success" : "text-destructive"}`}>
              {asset.change >= 0 ? "+" : ""}
              {asset.change.toFixed(2)}%
            </span>
          </div>
        </div>
        <Button variant="outline" size="lg" onClick={() => toggle(asset.symbol)} className="gap-2">
          <Star
            className={`h-5 w-5 ${isWatched(asset.symbol) ? "fill-primary text-primary" : "text-muted-foreground"}`}
          />
          {isWatched(asset.symbol) ? "Watching" : "Watch"}
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border bg-card p-4">
          <p className="text-xs text-muted-foreground">Market Cap</p>
          <p className="mt-1 text-xl font-bold text-foreground">{formatLarge(asset.marketCap)}</p>
        </Card>
        <Card className="border-border bg-card p-4">
          <p className="text-xs text-muted-foreground">24h Volume</p>
          <p className="mt-1 text-xl font-bold text-foreground">{formatLarge(asset.volume)}</p>
        </Card>
        <Card className="border-border bg-card p-4">
          <p className="text-xs text-muted-foreground">Rank</p>
          <p className="mt-1 text-xl font-bold text-foreground">#{asset.rank || "N/A"}</p>
        </Card>
        <Card className="border-border bg-card p-4">
          <p className="text-xs text-muted-foreground">Symbol</p>
          <p className="mt-1 text-xl font-bold font-mono text-foreground">{asset.symbol}</p>
        </Card>
      </div>
    </div>
  )
}

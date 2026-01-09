"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Activity } from "lucide-react"
import type { CryptoData } from "@/lib/crypto-api"

interface MarketStatsProps {
  assets: CryptoData[]
}

export function MarketStats({ assets }: MarketStatsProps) {
  const totalMarketCap = assets.reduce((acc, asset) => acc + (asset.marketCap || 0), 0)
  const total24hVolume = assets.reduce((acc, asset) => acc + (asset.volume || 0), 0)

  const gainers = assets.filter((a) => a.change > 0).length
  const losers = assets.filter((a) => a.change < 0).length

  const formatLarge = (num: number) => {
    if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`
    return `$${(num / 1e6).toFixed(2)}M`
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="border-border bg-card p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Activity className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total Market Cap</p>
            <p className="text-2xl font-bold text-foreground">{formatLarge(totalMarketCap)}</p>
          </div>
        </div>
      </Card>

      <Card className="border-border bg-card p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
            <TrendingUp className="h-5 w-5 text-success" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">24h Volume</p>
            <p className="text-2xl font-bold text-foreground">{formatLarge(total24hVolume)}</p>
          </div>
        </div>
      </Card>

      <Card className="border-border bg-card p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
            <TrendingDown className="h-5 w-5 text-accent" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Gainers / Losers</p>
            <p className="text-2xl font-bold text-foreground">
              <span className="text-success">{gainers}</span>
              <span className="text-muted-foreground"> / </span>
              <span className="text-destructive">{losers}</span>
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

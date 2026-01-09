"use client"

import { useState, useEffect, useCallback } from "react"
import { CandlestickChart } from "@/components/candlestick-chart"
import { RSIChart } from "@/components/rsi-chart"
import { TimeframeSelector } from "@/components/timeframe-selector"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"
import type { OHLCVData } from "@/lib/crypto-api"

interface ChartContainerProps {
  symbol: string
  initialData: OHLCVData[]
  initialInterval: "1h" | "4h" | "1d"
}

export function ChartContainer({ symbol, initialData, initialInterval }: ChartContainerProps) {
  const [data, setData] = useState<OHLCVData[]>(initialData || [])
  const [timeframe, setTimeframe] = useState<"1h" | "4h" | "1d">(initialInterval)
  const [showSMA, setShowSMA] = useState<boolean>(true)
  const [showEMA, setShowEMA] = useState<boolean>(true)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSMAChange = useCallback((checked: boolean | "indeterminate") => {
    setShowSMA(checked === true)
  }, [])

  const handleEMAChange = useCallback((checked: boolean | "indeterminate") => {
    setShowEMA(checked === true)
  }, [])

  const handleTimeframeChange = useCallback((newTimeframe: "1h" | "4h" | "1d") => {
    setTimeframe(newTimeframe)
  }, [])

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await fetch(`/api/ohlcv?symbol=${symbol}&interval=${timeframe}`)
        if (response.ok) {
          const newData = await response.json()
          if (newData.length === 0) {
            setError("Historical data not available with your API subscription")
          }
          setData(newData)
        } else {
          setError("Failed to fetch chart data")
        }
      } catch (error) {
        console.error("Failed to fetch OHLCV data:", error)
        setError("Failed to fetch chart data")
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()

    // Refresh data every 30 seconds
    const refreshIntervalId = setInterval(fetchData, 30000)

    return () => clearInterval(refreshIntervalId)
  }, [symbol, timeframe])

  return (
    <div className="space-y-4">
      {!isLoading && !error && data.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Checkbox 
                id="sma" 
                checked={showSMA} 
                onCheckedChange={handleSMAChange} 
              />
              <Label htmlFor="sma" className="text-sm font-medium text-foreground cursor-pointer">
                SMA (20)
              </Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox 
                id="ema" 
                checked={showEMA} 
                onCheckedChange={handleEMAChange} 
              />
              <Label htmlFor="ema" className="text-sm font-medium text-foreground cursor-pointer">
                EMA (50)
              </Label>
            </div>
          </div>
          <TimeframeSelector selected={timeframe} onSelect={handleTimeframeChange} />
        </div>
      )}

      {isLoading ? (
        <div className="flex h-[400px] items-center justify-center rounded-lg border border-border bg-card">
          <p className="text-muted-foreground">Loading chart data...</p>
        </div>
      ) : error ? (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : data.length > 0 ? (
        <>
          <CandlestickChart key={`candle-${symbol}`} data={data} symbol={symbol} showSMA={showSMA} showEMA={showEMA} />
          <RSIChart key={`rsi-${symbol}`} data={data} symbol={symbol} />
        </>
      ) : (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            No chart data available. Please try again later.
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}

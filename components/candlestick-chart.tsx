"use client"

import { useEffect, useRef, useState } from "react"
import { createChart, ColorType, type IChartApi, type ISeriesApi } from "lightweight-charts"
import type { OHLCVData } from "@/lib/crypto-api"
import { calculateSMA, calculateEMA } from "@/lib/indicators"

interface CandlestickChartProps {
  data: OHLCVData[]
  symbol: string
  showSMA?: boolean
  showEMA?: boolean
}

export function CandlestickChart({ data, symbol, showSMA = true, showEMA = true }: CandlestickChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<IChartApi | null>(null)
  const candlestickSeriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null)
  const smaSeriesRef = useRef<ISeriesApi<"Line"> | null>(null)
  const emaSeriesRef = useRef<ISeriesApi<"Line"> | null>(null)

  useEffect(() => {
    if (!chartContainerRef.current || data.length === 0) return
    
    // Clean up existing chart if it exists
    if (chartRef.current) {
      try {
        chartRef.current.remove()
      } catch (e) {
        console.error("Error removing chart:", e)
      }
      chartRef.current = null
      candlestickSeriesRef.current = null
      smaSeriesRef.current = null
      emaSeriesRef.current = null
    }

    try {
      const chart = createChart(chartContainerRef.current, {
        layout: {
          background: { type: ColorType.Solid, color: "transparent" },
          textColor: "#9ca3af",
        },
        width: chartContainerRef.current.clientWidth,
        height: 400,
        grid: {
          vertLines: { color: "#1f2937" },
          horzLines: { color: "#1f2937" },
        },
        crosshair: {
          mode: 1,
        },
        rightPriceScale: {
          borderColor: "#374151",
        },
        timeScale: {
          borderColor: "#374151",
          timeVisible: true,
          secondsVisible: false,
        },
      })

      chartRef.current = chart

      // Create candlestick series
      const candlestickSeries = chart.addCandlestickSeries({
        upColor: "#10b981",
        downColor: "#ef4444",
        borderVisible: false,
        wickUpColor: "#10b981",
        wickDownColor: "#ef4444",
      })

      candlestickSeriesRef.current = candlestickSeries

      // Format data for candlestick chart
      const candlestickData = data.map((d) => ({
        time: d.timestamp,
        open: d.open,
        high: d.high,
        low: d.low,
        close: d.close,
      }))

      candlestickSeries.setData(candlestickData)

      // Add SMA indicator
      if (showSMA) {
        const closePrices = data.map((d) => d.close)
        const smaValues = calculateSMA(closePrices, 20)

        const smaData = data
          .map((d, i) => ({
            time: d.timestamp,
            value: smaValues[i],
          }))
          .filter((d) => d.value !== null) as Array<{ time: number; value: number }>

        const smaSeries = chart.addLineSeries({
          color: "#3b82f6",
          lineWidth: 2,
          title: "SMA 20",
        })

        smaSeriesRef.current = smaSeries
        smaSeries.setData(smaData)
      }

      // Add EMA indicator
      if (showEMA) {
        const closePrices = data.map((d) => d.close)
        const emaValues = calculateEMA(closePrices, 50)

        const emaData = data
          .map((d, i) => ({
            time: d.timestamp,
            value: emaValues[i],
          }))
          .filter((d) => d.value !== null) as Array<{ time: number; value: number }>

        const emaSeries = chart.addLineSeries({
          color: "#8b5cf6",
          lineWidth: 2,
          title: "EMA 50",
        })

        emaSeriesRef.current = emaSeries
        emaSeries.setData(emaData)
      }

      chart.timeScale().fitContent()

      const handleResize = () => {
        if (chartContainerRef.current && chartRef.current) {
          chartRef.current.applyOptions({ width: chartContainerRef.current.clientWidth })
        }
      }

      window.addEventListener("resize", handleResize)

      return () => {
        window.removeEventListener("resize", handleResize)
        if (chartRef.current) {
          try {
            chartRef.current.remove()
          } catch (e) {
            console.error("Error removing chart in cleanup:", e)
          }
        }
      }
    } catch (error) {
      console.error("Error creating chart:", error)
    }
  }, [data, showSMA, showEMA])

  if (data.length === 0) {
    return (
      <div className="flex h-[400px] items-center justify-center rounded-lg border border-border bg-card">
        <p className="text-muted-foreground">No chart data available</p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-semibold text-foreground">{symbol} Price Chart</h3>
        <div className="flex items-center gap-4 text-xs">
          {showSMA && (
            <div className="flex items-center gap-1">
              <div className="h-3 w-3 rounded-full bg-[#3b82f6]" />
              <span className="text-muted-foreground">SMA 20</span>
            </div>
          )}
          {showEMA && (
            <div className="flex items-center gap-1">
              <div className="h-3 w-3 rounded-full bg-[#8b5cf6]" />
              <span className="text-muted-foreground">EMA 50</span>
            </div>
          )}
        </div>
      </div>
      <div ref={chartContainerRef} />
    </div>
  )
}

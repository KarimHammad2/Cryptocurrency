"use client"

import { useEffect, useRef, useState } from "react"
import { createChart, ColorType, type IChartApi, type ISeriesApi } from "lightweight-charts"
import type { OHLCVData } from "@/lib/crypto-api"
import { calculateRSI } from "@/lib/indicators"

interface RSIChartProps {
  data: OHLCVData[]
  symbol: string
}

export function RSIChart({ data, symbol }: RSIChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<IChartApi | null>(null)
  const rsiSeriesRef = useRef<ISeriesApi<"Line"> | null>(null)

  useEffect(() => {
    if (!chartContainerRef.current || data.length === 0) return
    
    // Clean up existing chart if it exists
    if (chartRef.current) {
      try {
        chartRef.current.remove()
      } catch (e) {
        console.error("Error removing RSI chart:", e)
      }
      chartRef.current = null
      rsiSeriesRef.current = null
    }

    try {
      const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: "transparent" },
        textColor: "#9ca3af",
      },
      width: chartContainerRef.current.clientWidth,
      height: 150,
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

    // Calculate RSI
    const closePrices = data.map((d) => d.close)
    const rsiValues = calculateRSI(closePrices, 14)

    const rsiData = data
      .map((d, i) => ({
        time: d.timestamp,
        value: rsiValues[i],
      }))
      .filter((d) => d.value !== null) as Array<{ time: number; value: number }>

    const rsiSeries = chart.addLineSeries({
      color: "#06b6d4",
      lineWidth: 2,
      title: "RSI 14",
    })

    rsiSeriesRef.current = rsiSeries
    rsiSeries.setData(rsiData)

    // Add overbought/oversold reference lines
    const overboughtLine = chart.addLineSeries({
      color: "#ef4444",
      lineWidth: 1,
      lineStyle: 2,
      priceLineVisible: false,
    })

    overboughtLine.setData([
      { time: data[0].timestamp, value: 70 },
      { time: data[data.length - 1].timestamp, value: 70 },
    ])

    const oversoldLine = chart.addLineSeries({
      color: "#10b981",
      lineWidth: 1,
      lineStyle: 2,
      priceLineVisible: false,
    })

    oversoldLine.setData([
      { time: data[0].timestamp, value: 30 },
      { time: data[data.length - 1].timestamp, value: 30 },
    ])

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
            console.error("Error removing RSI chart in cleanup:", e)
          }
        }
      }
    } catch (error) {
      console.error("Error creating RSI chart:", error)
    }
  }, [data])

  if (data.length === 0) {
    return (
      <div className="flex h-[150px] items-center justify-center rounded-lg border border-border bg-card">
        <p className="text-muted-foreground">No RSI data available</p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">RSI (14)</h3>
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1">
            <div className="h-2 w-2 rounded-full bg-[#ef4444]" />
            <span className="text-muted-foreground">Overbought (70)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-2 w-2 rounded-full bg-[#10b981]" />
            <span className="text-muted-foreground">Oversold (30)</span>
          </div>
        </div>
      </div>
      <div ref={chartContainerRef} />
    </div>
  )
}

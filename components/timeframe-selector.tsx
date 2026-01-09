"use client"

import { Button } from "@/components/ui/button"

interface TimeframeSelectorProps {
  selected: "1h" | "4h" | "1d"
  onSelect: (timeframe: "1h" | "4h" | "1d") => void
}

export function TimeframeSelector({ selected, onSelect }: TimeframeSelectorProps) {
  const timeframes: Array<"1h" | "4h" | "1d"> = ["1h", "4h", "1d"]

  return (
    <div className="flex items-center gap-2 rounded-lg border border-border bg-card p-1">
      {timeframes.map((tf) => (
        <Button
          key={tf}
          variant={selected === tf ? "default" : "ghost"}
          size="sm"
          onClick={() => onSelect(tf)}
          className={`h-8 px-4 text-xs font-medium ${
            selected === tf ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {tf}
        </Button>
      ))}
    </div>
  )
}

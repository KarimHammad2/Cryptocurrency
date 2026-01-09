"use client"

import { useState, useEffect } from "react"
import { getWatchlist, addToWatchlist, removeFromWatchlist, isInWatchlist } from "@/lib/watchlist"

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState<string[]>([])

  useEffect(() => {
    setWatchlist(getWatchlist())
  }, [])

  const add = (symbol: string) => {
    addToWatchlist(symbol)
    setWatchlist(getWatchlist())
  }

  const remove = (symbol: string) => {
    removeFromWatchlist(symbol)
    setWatchlist(getWatchlist())
  }

  const toggle = (symbol: string) => {
    if (isInWatchlist(symbol)) {
      remove(symbol)
    } else {
      add(symbol)
    }
  }

  const isWatched = (symbol: string) => {
    return watchlist.includes(symbol)
  }

  return { watchlist, add, remove, toggle, isWatched }
}

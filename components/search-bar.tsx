"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Asset } from "@/lib/crypto-api"

export function SearchBar() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<Asset[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  useEffect(() => {
    const searchAssets = async () => {
      if (query.length < 2) {
        setResults([])
        setIsOpen(false)
        return
      }

      setIsLoading(true)
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
        if (response.ok) {
          const data = await response.json()
          setResults(data)
          setIsOpen(true)
        }
      } catch (error) {
        console.error("Search failed:", error)
      } finally {
        setIsLoading(false)
      }
    }

    const debounceTimer = setTimeout(searchAssets, 300)
    return () => clearTimeout(debounceTimer)
  }, [query])

  const handleSelectAsset = (symbol: string) => {
    setQuery("")
    setIsOpen(false)
    router.push(`/asset/${symbol}`)
  }

  return (
    <div ref={searchRef} className="relative w-full max-w-xl">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search cryptocurrencies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-secondary pl-10 pr-10 text-foreground placeholder:text-muted-foreground"
        />
        {query && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setQuery("")
              setIsOpen(false)
            }}
            className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <Card className="absolute z-50 mt-2 w-full border-border bg-card shadow-lg">
          <div className="max-h-96 overflow-y-auto">
            {results.map((asset) => (
              <button
                key={asset.symbol}
                onClick={() => handleSelectAsset(asset.symbol)}
                className="flex w-full items-center gap-3 border-b border-border p-3 text-left transition-colors hover:bg-secondary/50 last:border-b-0"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-mono text-sm font-bold text-primary">
                  {asset.symbol.substring(0, 2)}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-foreground">{asset.symbol}</div>
                  <div className="text-xs text-muted-foreground">{asset.name}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm font-medium text-foreground">
                    ${asset.price >= 1 ? asset.price.toFixed(2) : asset.price.toFixed(6)}
                  </div>
                  <div className={`text-xs font-medium ${asset.change_24h >= 0 ? "text-success" : "text-destructive"}`}>
                    {asset.change_24h >= 0 ? "+" : ""}
                    {asset.change_24h.toFixed(2)}%
                  </div>
                </div>
              </button>
            ))}
          </div>
        </Card>
      )}

      {isOpen && query.length >= 2 && results.length === 0 && !isLoading && (
        <Card className="absolute z-50 mt-2 w-full border-border bg-card p-4 shadow-lg">
          <p className="text-center text-sm text-muted-foreground">No results found for "{query}"</p>
        </Card>
      )}
    </div>
  )
}

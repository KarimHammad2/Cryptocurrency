// Watchlist management using localStorage

const WATCHLIST_KEY = "crypto-watchlist"

export function getWatchlist(): string[] {
  if (typeof window === "undefined") return []

  try {
    const stored = localStorage.getItem(WATCHLIST_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export function addToWatchlist(symbol: string): void {
  const watchlist = getWatchlist()
  if (!watchlist.includes(symbol)) {
    watchlist.push(symbol)
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist))
  }
}

export function removeFromWatchlist(symbol: string): void {
  const watchlist = getWatchlist()
  const filtered = watchlist.filter((s) => s !== symbol)
  localStorage.setItem(WATCHLIST_KEY, JSON.stringify(filtered))
}

export function isInWatchlist(symbol: string): boolean {
  return getWatchlist().includes(symbol)
}

import Link from "next/link"
import { TrendingUp } from "lucide-react"
import { SearchBar } from "@/components/search-bar"

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-xl font-bold text-foreground">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <TrendingUp className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="hidden text-pretty sm:inline">CryptoTracker</span>
        </Link>

        <div className="flex-1 max-w-xl mx-4">
          <SearchBar />
        </div>

        <nav className="flex shrink-0 items-center gap-6">
          <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Markets
          </Link>
          <Link
            href="/watchlist"
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            Watchlist
          </Link>
        </nav>
      </div>
    </header>
  )
}

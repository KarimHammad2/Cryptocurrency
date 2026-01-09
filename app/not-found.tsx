import Link from "next/link"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h1 className="text-6xl font-bold text-foreground">404</h1>
          <h2 className="text-2xl font-semibold text-foreground">Asset Not Found</h2>
          <p className="text-muted-foreground">
            The cryptocurrency asset you're looking for doesn't exist or has been removed.
          </p>
          <Link href="/">
            <Button className="mt-4">Return to Markets</Button>
          </Link>
        </div>
      </main>
    </div>
  )
}

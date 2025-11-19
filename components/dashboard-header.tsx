import Link from "next/link"
import { Flame } from "lucide-react"
import { RefreshButton } from "@/components/refresh-button"

export function DashboardHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary hype-glow">
                <Flame className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">
                  Hype<span className="text-primary">X</span>
                </h1>
                <p className="text-sm text-muted-foreground">Análise de Tendências do YouTube</p>
              </div>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/videos"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Vídeos
            </Link>
            <Link
              href="/canais"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Canais
            </Link>
            <Link
              href="/comentarios"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Comentários
            </Link>
            <Link
              href="/analises"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Análises
            </Link>
          </nav>

          <RefreshButton />
        </div>
      </div>
    </header>
  )
}

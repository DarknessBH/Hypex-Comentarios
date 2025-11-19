import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Video, Users, TrendingUp, Eye } from "lucide-react"

interface StatsCardsProps {
  totalVideos: number
  totalChannels: number
  avgHype: string
  totalViews: number
}

export function StatsCards({ totalVideos, totalChannels, avgHype, totalViews }: StatsCardsProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000000) return `${(num / 1000000000).toFixed(1)}B`
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="border-primary/20 hype-glow">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total de Vídeos</CardTitle>
          <Video className="w-4 h-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{totalVideos}</div>
          <p className="text-xs text-muted-foreground mt-1">Vídeos analisados</p>
        </CardContent>
      </Card>

      <Card className="border-primary/20">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Canais Monitorados</CardTitle>
          <Users className="w-4 h-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{totalChannels}</div>
          <p className="text-xs text-muted-foreground mt-1">Canais ativos</p>
        </CardContent>
      </Card>

      <Card className="border-primary/20">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Hype Médio</CardTitle>
          <TrendingUp className="w-4 h-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{avgHype}</div>
          <p className="text-xs text-muted-foreground mt-1">Score de 0 a 100</p>
        </CardContent>
      </Card>

      <Card className="border-primary/20">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total de Views</CardTitle>
          <Eye className="w-4 h-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{formatNumber(totalViews)}</div>
          <p className="text-xs text-muted-foreground mt-1">Visualizações totais</p>
        </CardContent>
      </Card>
    </div>
  )
}

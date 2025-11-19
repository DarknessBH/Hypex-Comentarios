import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { TrendingVideo } from "@/lib/types"
import { TrendingUp, Eye, ThumbsUp } from "lucide-react"

interface TrendingVideosTableProps {
  videos: TrendingVideo[]
}

export function TrendingVideosTable({ videos }: TrendingVideosTableProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  const getHypeBadgeColor = (score: number) => {
    if (score >= 90) return "bg-primary text-primary-foreground hype-glow"
    if (score >= 70) return "bg-primary/80 text-primary-foreground"
    if (score >= 50) return "bg-primary/60 text-primary-foreground"
    return "bg-muted text-muted-foreground"
  }

  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle className="text-foreground flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Vídeos em Alta
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {videos.map((video, index) => (
            <div
              key={video.id_video}
              className="flex items-start gap-4 p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors"
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-sm font-bold text-primary">{index + 1}</span>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground text-balance mb-1">{video.titulo}</h3>
                <p className="text-sm text-muted-foreground mb-2">{video.nome_canal}</p>

                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    <span>{formatNumber(video.visualizacoes)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <ThumbsUp className="w-3 h-3" />
                    <span>{formatNumber(video.likes)}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                <Badge className={getHypeBadgeColor(video.hype_score)}>Hype: {video.hype_score.toFixed(1)}</Badge>
                <div className="text-xs text-muted-foreground">Eng: {video.engagement_rate.toFixed(2)}%</div>
              </div>
            </div>
          ))}

          {videos.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <p>Nenhum vídeo encontrado.</p>
              <p className="text-sm mt-2">Adicione dados às tabelas youtube_canais e youtube_videos.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

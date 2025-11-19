"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import type { TrendingVideo } from "@/lib/types"
import { Eye, ThumbsUp, TrendingUp, Calendar, ExternalLink } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface VideoDetailDialogProps {
  video: TrendingVideo
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function VideoDetailDialog({ video, open, onOpenChange }: VideoDetailDialogProps) {
  const daysSincePublished = Math.floor((Date.now() - new Date(video.publicado_em).getTime()) / (1000 * 60 * 60 * 24))

  const getHypeReasons = () => {
    const reasons = []

    if (video.engagement_rate > 5) {
      reasons.push({
        icon: "📊",
        title: "Alta taxa de engajamento",
        description: `${video.engagement_rate.toFixed(1)}% - O vídeo tem uma proporção excelente de likes em relação às visualizações.`,
      })
    }

    if (video.visualizacoes > 10000) {
      reasons.push({
        icon: "👁️",
        title: "Alcance crescente",
        description: `com ${(video.visualizacoes / 1000).toFixed(1)}K visualizações - O vídeo está ganhando tração.`,
      })
    }

    if (daysSincePublished <= 7) {
      reasons.push({
        icon: "🔥",
        title: "Conteúdo recente",
        description: `Publicado há apenas ${daysSincePublished} dia(s), ainda está em fase de crescimento viral.`,
      })
    }

    if (video.trending_score > 100) {
      reasons.push({
        icon: "🚀",
        title: "Alta tendência viral",
        description: "O vídeo está em trajetória de crescimento exponencial e pode se tornar um viral.",
      })
    }

    if (video.relevance_score > 50) {
      reasons.push({
        icon: "⭐",
        title: "Alta relevância",
        description: "O conteúdo está ressoando fortemente com o público.",
      })
    }

    return reasons
  }

  const reasons = getHypeReasons()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl pr-8">{video.titulo}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {video.thumbnail_video && (
            <div className="relative w-full h-64 rounded-lg overflow-hidden">
              <Image
                src={video.thumbnail_video || "/placeholder.svg"}
                alt={video.titulo}
                fill
                className="object-cover"
              />
              <div className="absolute top-4 right-4">
                <Badge variant="default" className="text-lg px-3 py-1">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Hype: {video.hype_score.toFixed(0)}
                </Badge>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3">
            {video.thumbnail_canal && (
              <Image
                src={video.thumbnail_canal || "/placeholder.svg"}
                alt={video.nome_canal}
                width={48}
                height={48}
                className="rounded-full"
              />
            )}
            <div>
              <p className="font-semibold text-foreground">{video.nome_canal}</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-3 h-3" />
                <span>Publicado há {daysSincePublished} dia(s)</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-1 p-4 rounded-lg bg-muted">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Eye className="w-4 h-4" />
                <span className="text-xs">Visualizações</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{video.visualizacoes.toLocaleString()}</p>
            </div>

            <div className="space-y-1 p-4 rounded-lg bg-muted">
              <div className="flex items-center gap-2 text-muted-foreground">
                <ThumbsUp className="w-4 h-4" />
                <span className="text-xs">Likes</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{video.likes.toLocaleString()}</p>
            </div>

            <div className="space-y-1 p-4 rounded-lg bg-muted">
              <div className="flex items-center gap-2 text-muted-foreground">
                <TrendingUp className="w-4 h-4" />
                <span className="text-xs">Engajamento</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{video.engagement_rate.toFixed(1)}%</p>
            </div>

            <div className="space-y-1 p-4 rounded-lg bg-muted">
              <div className="flex items-center gap-2 text-muted-foreground">
                <TrendingUp className="w-4 h-4" />
                <span className="text-xs">Tendência</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{video.trending_score.toFixed(0)}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Por que este vídeo tem Hype?</h3>

            {reasons.length > 0 ? (
              <div className="space-y-3">
                {reasons.map((reason, idx) => (
                  <div key={idx} className="flex gap-3 p-4 rounded-lg bg-muted/50">
                    <span className="text-2xl flex-shrink-0">{reason.icon}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">
                        {idx + 1}. <span className="font-bold">{reason.title}</span> (
                        {reason.description.split(" - ")[0]})
                      </p>
                      {reason.description.includes(" - ") && (
                        <p className="text-sm text-muted-foreground mt-1">{reason.description.split(" - ")[1]}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">Este vídeo está em fase inicial de análise.</p>
            )}
          </div>

          <div className="flex gap-3">
            <Button asChild className="flex-1">
              <Link href={video.link} target="_blank">
                <ExternalLink className="w-4 h-4 mr-2" />
                Ver no YouTube
              </Link>
            </Button>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Fechar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

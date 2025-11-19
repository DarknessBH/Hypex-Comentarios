"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { TrendingVideo } from "@/lib/types"
import { Eye, ThumbsUp, TrendingUp } from "lucide-react"
import Image from "next/image"
import { VideoDetailDialog } from "@/components/video-detail-dialog"
import { useState } from "react"

interface VideoGridProps {
  videos: TrendingVideo[]
}

export function VideoGrid({ videos }: VideoGridProps) {
  const [selectedVideo, setSelectedVideo] = useState<TrendingVideo | null>(null)

  if (videos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Nenhum vídeo encontrado</p>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {videos.map((video) => (
          <Card
            key={video.id_video}
            className="bg-card hover:bg-accent/5 transition-all duration-200 cursor-pointer group"
            onClick={() => setSelectedVideo(video)}
          >
            <CardContent className="p-0">
              <div className="relative w-full h-48 overflow-hidden rounded-t-lg">
                {video.thumbnail_video ? (
                  <Image
                    src={video.thumbnail_video || "/placeholder.svg"}
                    alt={video.titulo}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center">
                    <span className="text-muted-foreground">Sem thumbnail</span>
                  </div>
                )}
                <div className="absolute top-2 right-2">
                  <Badge variant="default" className="bg-primary/90 backdrop-blur-sm">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    {video.hype_score.toFixed(0)}
                  </Badge>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div className="flex items-start gap-2">
                  {video.thumbnail_canal && (
                    <Image
                      src={video.thumbnail_canal || "/placeholder.svg"}
                      alt={video.nome_canal}
                      width={36}
                      height={36}
                      className="rounded-full flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm line-clamp-2 text-foreground group-hover:text-primary transition-colors">
                      {video.titulo}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">{video.nome_canal}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    <span>{(video.visualizacoes / 1000).toFixed(1)}K</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <ThumbsUp className="w-3 h-3" />
                    <span>{(video.likes / 1000).toFixed(1)}K</span>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {video.engagement_rate.toFixed(1)}%
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedVideo && (
        <VideoDetailDialog
          video={selectedVideo}
          open={!!selectedVideo}
          onOpenChange={(open) => !open && setSelectedVideo(null)}
        />
      )}
    </>
  )
}

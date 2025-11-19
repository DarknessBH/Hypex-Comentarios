import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { YouTubeChannel } from "@/lib/types"
import { Users, Eye, Video } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface ChannelWithThumbnail extends YouTubeChannel {
  thumbnail?: string
}

interface ChannelGridProps {
  channels: ChannelWithThumbnail[]
}

export function ChannelGrid({ channels }: ChannelGridProps) {
  if (channels.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Nenhum canal encontrado</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {channels.map((channel) => (
        <Link key={channel.id_canal} href={channel.link_canal} target="_blank">
          <Card className="bg-card hover:bg-accent/5 transition-all duration-200 group">
            <CardContent className="p-6 space-y-4">
              <div className="flex flex-col items-center text-center space-y-3">
                {channel.thumbnail ? (
                  <Image
                    src={channel.thumbnail || "/placeholder.svg"}
                    alt={channel.nome_canal}
                    width={80}
                    height={80}
                    className="rounded-full group-hover:scale-105 transition-transform duration-200"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
                    <Users className="w-8 h-8 text-muted-foreground" />
                  </div>
                )}

                <div className="space-y-1">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {channel.nome_canal}
                  </h3>
                  <Badge variant="secondary" className="text-xs">
                    {channel.tipo}
                  </Badge>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>Inscritos</span>
                  </div>
                  <span className="font-medium text-foreground">{(channel.inscritos / 1000000).toFixed(1)}M</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Eye className="w-4 h-4" />
                    <span>Visualizações</span>
                  </div>
                  <span className="font-medium text-foreground">{(channel.visualizacoes / 1000000).toFixed(1)}M</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Video className="w-4 h-4" />
                    <span>Vídeos</span>
                  </div>
                  <span className="font-medium text-foreground">{channel.quantidade_videos.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}

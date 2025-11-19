import { createClient } from "@/lib/supabase/server"
import type { YouTubeVideo, YouTubeChannel } from "@/lib/types"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Flame, Award } from "lucide-react"
import { TopChannelsChart } from "@/components/top-channels-chart"
import { CategoryDistribution } from "@/components/category-distribution"

export const revalidate = 0

export default async function AnalisesPage() {
  const supabase = await createClient()

  const { data: videos } = await supabase.from("youtube_videos").select("*")
  const { data: channels } = await supabase.from("youtube_canais").select("*")

  const channelMap = new Map<string, YouTubeChannel>()
  if (channels) {
    channels.forEach((channel: YouTubeChannel) => {
      channelMap.set(channel.id_canal, channel)
    })
  }

  // Calcular métricas agregadas
  const totalViews = videos?.reduce((sum, v) => sum + Number(v.visualizacoes), 0) || 0
  const totalLikes = videos?.reduce((sum, v) => sum + Number(v.likes), 0) || 0
  const avgEngagement = totalViews > 0 ? (totalLikes / totalViews) * 100 : 0

  // Top canais por views
  const channelStats = new Map<string, { views: number; videos: number }>()
  videos?.forEach((video: YouTubeVideo) => {
    const stats = channelStats.get(video.id_canal) || { views: 0, videos: 0 }
    stats.views += Number(video.visualizacoes)
    stats.videos += 1
    channelStats.set(video.id_canal, stats)
  })

  const topChannels = Array.from(channelStats.entries())
    .map(([id_canal, stats]) => ({
      nome: channelMap.get(id_canal)?.nome_canal || "Desconhecido",
      views: stats.views,
      videos: stats.videos,
    }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 10)

  // Vídeos em alta crescente
  const recentVideos =
    videos?.filter((v: YouTubeVideo) => {
      const days = (Date.now() - new Date(v.publicado_em).getTime()) / (1000 * 60 * 60 * 24)
      return days <= 7
    }) || []

  const growingVideos = recentVideos
    .map((v: YouTubeVideo) => ({
      titulo: v.titulo,
      views: Number(v.visualizacoes),
      likes: Number(v.likes),
      engagement: (Number(v.likes) / Number(v.visualizacoes)) * 100,
    }))
    .sort((a, b) => b.engagement - a.engagement)
    .slice(0, 5)

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex items-center gap-3">
          <TrendingUp className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-3xl font-bold text-foreground">Análises Avançadas</h2>
            <p className="text-muted-foreground">Métricas agregadas e insights detalhados</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border-blue-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total de Visualizações</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{(totalViews / 1000000).toFixed(1)}M</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/10 to-green-600/5 border-green-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total de Likes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{(totalLikes / 1000).toFixed(1)}K</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border-purple-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Engajamento Médio</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{avgEngagement.toFixed(2)}%</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-500/10 to-red-600/5 border-red-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Vídeos Recentes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{recentVideos.length}</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TopChannelsChart channels={topChannels} />
          <CategoryDistribution />
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-primary" />
              Top 5 Vídeos em Crescimento (Última Semana)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {growingVideos.map((video, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <Award className="w-5 h-5 text-primary flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm line-clamp-1">{video.titulo}</p>
                      <p className="text-xs text-muted-foreground">
                        {(video.views / 1000).toFixed(1)}K views • {video.likes.toLocaleString()} likes
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-bold text-green-500">{video.engagement.toFixed(1)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

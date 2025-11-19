import { createClient } from "@/lib/supabase/server"
import type { YouTubeVideo, YouTubeChannel, TrendingVideo } from "@/lib/types"
import { DashboardHeader } from "@/components/dashboard-header"
import { StatsCards } from "@/components/stats-cards"
import { TrendingVideosTable } from "@/components/trending-videos-table"
import { HypeChart } from "@/components/hype-chart"
import { EngagementChart } from "@/components/engagement-chart"

function calculateHypeMetrics(video: YouTubeVideo, channelName: string): TrendingVideo {
  const viewCount = Number(video.visualizacoes) || 0
  const likeCount = Number(video.likes) || 0

  // Calcular engagement rate: likes / views * 100
  const engagementRate = viewCount > 0 ? (likeCount / viewCount) * 100 : 0

  // Calcular fator de recência (vídeos mais recentes têm score maior)
  const publishedDate = new Date(video.publicado_em)
  const now = new Date()
  const daysSincePublished = (now.getTime() - publishedDate.getTime()) / (1000 * 60 * 60 * 24)
  const recencyFactor = Math.max(0.1, 1 - daysSincePublished / 365) // Decai ao longo de 1 ano

  // Calcular hype score: combinação de views, engagement e recência
  const hypeScore = engagementRate * Math.log10(viewCount + 1) * recencyFactor * 10

  // Calcular trending score: baseado em views e engagement
  const trendingScore = (viewCount / 1000) * engagementRate * recencyFactor

  // Calcular relevance score: baseado em engagement e recência
  const relevanceScore = engagementRate * recencyFactor * 100

  return {
    id_video: video.id_video,
    titulo: video.titulo,
    id_canal: video.id_canal,
    nome_canal: channelName,
    visualizacoes: viewCount,
    likes: likeCount,
    publicado_em: video.publicado_em,
    hype_score: Number(hypeScore.toFixed(2)),
    engagement_rate: Number(engagementRate.toFixed(2)),
    trending_score: Number(trendingScore.toFixed(2)),
    relevance_score: Number(relevanceScore.toFixed(2)),
    link: video.link,
  }
}

export const revalidate = 0

export default async function HomePage() {
  const supabase = await createClient()

  const { data: videos } = await supabase
    .from("youtube_videos")
    .select("*")
    .order("visualizacoes", { ascending: false })
    .limit(50)

  const { data: channels } = await supabase.from("youtube_canais").select("*")

  const channelMap = new Map<string, string>()
  if (channels) {
    channels.forEach((channel: YouTubeChannel) => {
      channelMap.set(channel.id_canal, channel.nome_canal)
    })
  }

  const trendingVideos: TrendingVideo[] = videos
    ? videos
        .map((video: YouTubeVideo) => {
          const channelName = channelMap.get(video.id_canal) || "Canal Desconhecido"
          return calculateHypeMetrics(video, channelName)
        })
        .sort((a, b) => b.hype_score - a.hype_score)
        .slice(0, 10)
    : []

  const { count: totalVideos } = await supabase.from("youtube_videos").select("*", { count: "exact", head: true })
  const { count: totalChannels } = await supabase.from("youtube_canais").select("*", { count: "exact", head: true })

  const avgHype =
    trendingVideos.length > 0
      ? (trendingVideos.reduce((sum, v) => sum + v.hype_score, 0) / trendingVideos.length).toFixed(1)
      : "0"

  const { data: viewsData } = await supabase.from("youtube_videos").select("visualizacoes")
  const totalViews = viewsData ? viewsData.reduce((sum, v) => sum + Number(v.visualizacoes), 0) : 0

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8 space-y-8">
        <StatsCards
          totalVideos={totalVideos || 0}
          totalChannels={totalChannels || 0}
          avgHype={avgHype}
          totalViews={totalViews}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HypeChart videos={trendingVideos} />
          <EngagementChart videos={trendingVideos} />
        </div>

        <TrendingVideosTable videos={trendingVideos} />
      </main>
    </div>
  )
}

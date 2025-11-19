"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import type { YouTubeVideo, TrendingVideo, VideoThumbnail, ChannelThumbnail } from "@/lib/types"
import { DashboardHeader } from "@/components/dashboard-header"
import { VideoGrid } from "@/components/video-grid"
import { FiltersBar } from "@/components/filters-bar"
import { Play } from 'lucide-react'

function calculateHypeMetrics(video: YouTubeVideo, channelName: string, channelSubscribers: number): TrendingVideo {
  const viewCount = Number(video.visualizacoes) || 0
  const likeCount = Number(video.likes) || 0
  
  const taxaEngajamento = viewCount > 0 ? (likeCount / viewCount) : 0
  const publishedDate = new Date(video.publicado_em)
  const now = new Date()
  const daysSincePublished = Math.max(1, (now.getTime() - publishedDate.getTime()) / (1000 * 60 * 60 * 24))
  const taxaCrescimento = viewCount / daysSincePublished
  const pontuacaoTendencia = (taxaEngajamento + (taxaCrescimento / 10000)) / 2
  const pontuacaoRelevancia = channelSubscribers > 0 ? viewCount / channelSubscribers : 0
  
  const hypeScore = (
    (0.3 * taxaEngajamento) +
    (0.25 * Math.min(1, taxaCrescimento / 10000)) +
    (0.25 * pontuacaoTendencia) +
    (0.2 * Math.min(1, pontuacaoRelevancia))
  ) * 100

  return {
    id_video: video.id_video,
    titulo: video.titulo,
    id_canal: video.id_canal,
    nome_canal: channelName,
    visualizacoes: viewCount,
    likes: likeCount,
    publicado_em: video.publicado_em,
    hype_score: Number(hypeScore.toFixed(2)),
    engagement_rate: Number((taxaEngajamento * 100).toFixed(2)),
    trending_score: Number((pontuacaoTendencia * 100).toFixed(2)),
    relevance_score: Number((pontuacaoRelevancia * 100).toFixed(2)),
    link: video.link,
  }
}

export default function VideosPage() {
  const [videos, setVideos] = useState<TrendingVideo[]>([])
  const [filteredVideos, setFilteredVideos] = useState<TrendingVideo[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("hype")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadVideos() {
      const supabase = createClient()

      const { data: videosData } = await supabase
        .from("youtube_videos")
        .select("*")
        .order("visualizacoes", { ascending: false })

      const { data: channels } = await supabase.from("youtube_canais").select("*")
      const { data: videoThumbnails } = await supabase.from("miniatura_videos").select("*")
      const { data: channelThumbnails } = await supabase.from("miniatura_canal").select("*")

      const channelMap = new Map<string, { nome: string; inscritos: number }>()
      if (channels) {
        channels.forEach((channel: any) => {
          channelMap.set(channel.id_canal, {
            nome: channel.nome_canal,
            inscritos: Number(channel.inscritos) || 0
          })
        })
      }

      const videoThumbnailMap = new Map<string, { thumbnail: string; channelId: string }>()
      if (videoThumbnails) {
        videoThumbnails.forEach((thumb: VideoThumbnail) => {
          videoThumbnailMap.set(thumb["Id_ vídeo"], {
            thumbnail: thumb.thumbnail_video,
            channelId: thumb.id_canal,
          })
        })
      }

      const channelThumbnailMap = new Map<string, string>()
      if (channelThumbnails) {
        channelThumbnails.forEach((thumb: ChannelThumbnail) => {
          channelThumbnailMap.set(thumb.id_canal, thumb.thumbnail_canal)
        })
      }

      const trendingVideos: TrendingVideo[] = videosData
        ? videosData
            .map((video: YouTubeVideo) => {
              const thumbData = videoThumbnailMap.get(video.id_video)
              const correctChannelId = thumbData?.channelId || video.id_canal
              const channelInfo = channelMap.get(correctChannelId)

              const trendingVideo = calculateHypeMetrics(
                video,
                channelInfo?.nome || "Canal Desconhecido",
                channelInfo?.inscritos || 0
              )

              return {
                ...trendingVideo,
                thumbnail_video: thumbData?.thumbnail,
                thumbnail_canal: channelThumbnailMap.get(correctChannelId),
              }
            })
            .sort((a, b) => b.hype_score - a.hype_score)
        : []

      setVideos(trendingVideos)
      setFilteredVideos(trendingVideos)
      setLoading(false)
    }

    loadVideos()
  }, [])

  useEffect(() => {
    let result = [...videos]

    if (searchQuery) {
      result = result.filter(
        (v) =>
          v.titulo.toLowerCase().includes(searchQuery.toLowerCase()) ||
          v.nome_canal.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    switch (sortBy) {
      case "hype":
        result.sort((a, b) => b.hype_score - a.hype_score)
        break
      case "views":
        result.sort((a, b) => b.visualizacoes - a.visualizacoes)
        break
      case "engagement":
        result.sort((a, b) => b.engagement_rate - a.engagement_rate)
        break
      case "recent":
        result.sort((a, b) => new Date(b.publicado_em).getTime() - new Date(a.publicado_em).getTime())
        break
    }

    setFilteredVideos(result)
  }, [searchQuery, sortBy, videos])

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardHeader />
        <div className="flex items-center justify-center h-96">
          <p className="text-muted-foreground">Carregando vídeos...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex items-center gap-3">
          <Play className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-3xl font-bold text-foreground">Todos os Vídeos</h2>
            <p className="text-muted-foreground">{filteredVideos.length} vídeos analisados</p>
          </div>
        </div>

        <FiltersBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        <VideoGrid videos={filteredVideos} />
      </main>
    </div>
  )
}

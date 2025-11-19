export interface YouTubeChannel {
  id_canal: string
  nome_canal: string
  link_canal: string
  tipo: string
  url_personalizada: string | null
  inscritos: number
  inscritos_ocultos: boolean
  visualizacoes: number
  quantidade_videos: number
  publicado_em: string
}

export interface YouTubeVideo {
  id_video: string
  id_canal: string
  titulo: string
  link: string
  visualizacoes: number
  likes: number
  categoria_id: number | null
  publicado_em: string
}

export interface HypeMetrics {
  id: string
  video_id: string
  hype_score: number
  engagement_rate: number
  growth_rate: number | null
  trending_score: number | null
  relevance_score: number | null
  calculated_at: string
}

export interface TrendingVideo {
  id_video: string
  titulo: string
  id_canal: string
  nome_canal: string
  visualizacoes: number
  likes: number
  publicado_em: string
  hype_score: number
  engagement_rate: number
  trending_score: number
  relevance_score: number
  link: string
  thumbnail_video?: string
  thumbnail_canal?: string
}

export interface YouTubeComment {
  id_comentario: string
  id_video: string
  id_canal: string
  comentario: string
}

export interface CommentAnalysis {
  id_video: string
  titulo: string
  nome_canal: string
  total_comentarios: number
  sentimento_positivo: number
  sentimento_negativo: number
  sentimento_neutro: number
  palavras_chave: string[]
  thumbnail_video?: string
}

export interface VideoThumbnail {
  "Id_ vídeo": string
  thumbnail_video: string
  id_canal: string
}

export interface ChannelThumbnail {
  id_canal: string
  thumbnail_canal: string
}

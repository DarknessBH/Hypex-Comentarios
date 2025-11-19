-- Tabela de canais do YouTube
CREATE TABLE IF NOT EXISTS public.youtube_channels (
  id TEXT PRIMARY KEY,
  channel_name TEXT NOT NULL,
  subscriber_count BIGINT DEFAULT 0,
  video_count INTEGER DEFAULT 0,
  view_count BIGINT DEFAULT 0,
  description TEXT,
  thumbnail_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de vídeos do YouTube
CREATE TABLE IF NOT EXISTS public.youtube_videos (
  id TEXT PRIMARY KEY,
  channel_id TEXT REFERENCES public.youtube_channels(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  published_at TIMESTAMP WITH TIME ZONE NOT NULL,
  view_count BIGINT DEFAULT 0,
  like_count BIGINT DEFAULT 0,
  comment_count BIGINT DEFAULT 0,
  duration INTEGER, -- em segundos
  thumbnail_url TEXT,
  tags TEXT[],
  category_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de métricas de hype calculadas
CREATE TABLE IF NOT EXISTS public.hype_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id TEXT REFERENCES public.youtube_videos(id) ON DELETE CASCADE,
  hype_score DECIMAL(10, 2) NOT NULL, -- Score de 0 a 100
  engagement_rate DECIMAL(5, 2) NOT NULL, -- Taxa de engajamento em %
  growth_rate DECIMAL(5, 2), -- Taxa de crescimento
  trending_score DECIMAL(10, 2), -- Score de tendência
  relevance_score DECIMAL(10, 2), -- Score de relevância
  calculated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(video_id, calculated_at)
);

-- Índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_videos_channel_id ON public.youtube_videos(channel_id);
CREATE INDEX IF NOT EXISTS idx_videos_published_at ON public.youtube_videos(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_videos_view_count ON public.youtube_videos(view_count DESC);
CREATE INDEX IF NOT EXISTS idx_hype_metrics_video_id ON public.hype_metrics(video_id);
CREATE INDEX IF NOT EXISTS idx_hype_metrics_hype_score ON public.hype_metrics(hype_score DESC);
CREATE INDEX IF NOT EXISTS idx_hype_metrics_calculated_at ON public.hype_metrics(calculated_at DESC);

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para atualizar updated_at
CREATE TRIGGER update_youtube_channels_updated_at
  BEFORE UPDATE ON public.youtube_channels
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_youtube_videos_updated_at
  BEFORE UPDATE ON public.youtube_videos
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- View para análise de hype em tempo real
CREATE OR REPLACE VIEW public.trending_videos AS
SELECT 
  v.id,
  v.title,
  v.channel_id,
  c.channel_name,
  v.view_count,
  v.like_count,
  v.comment_count,
  v.published_at,
  h.hype_score,
  h.engagement_rate,
  h.trending_score,
  h.relevance_score,
  v.thumbnail_url
FROM public.youtube_videos v
LEFT JOIN public.youtube_channels c ON v.channel_id = c.id
LEFT JOIN LATERAL (
  SELECT * FROM public.hype_metrics
  WHERE video_id = v.id
  ORDER BY calculated_at DESC
  LIMIT 1
) h ON true
ORDER BY h.hype_score DESC NULLS LAST;

COMMENT ON TABLE public.youtube_channels IS 'Armazena informações dos canais do YouTube';
COMMENT ON TABLE public.youtube_videos IS 'Armazena informações dos vídeos do YouTube';
COMMENT ON TABLE public.hype_metrics IS 'Armazena métricas de hype calculadas para cada vídeo';
COMMENT ON VIEW public.trending_videos IS 'View com vídeos em alta ordenados por hype score';

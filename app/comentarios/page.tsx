import { createClient } from "@/lib/supabase/server"
import type { YouTubeComment, YouTubeVideo, CommentAnalysis } from "@/lib/types"
import { DashboardHeader } from "@/components/dashboard-header"
import { CommentAnalysisCard } from "@/components/comment-analysis-card"
import { GeneralCommentAnalysis } from "@/components/general-comment-analysis"
import { MessageSquare } from "lucide-react"

function analyzeComments(comments: YouTubeComment[]): {
  positivo: number
  negativo: number
  neutro: number
  palavrasChave: string[]
} {
  const positiveWords = [
    "bom",
    "ótimo",
    "excelente",
    "incrível",
    "maravilhoso",
    "perfeito",
    "amei",
    "top",
    "legal",
    "massa",
  ]
  const negativeWords = ["ruim", "péssimo", "horrível", "terrível", "chato", "fraco", "decepcionante", "odiei"]

  let positivo = 0
  let negativo = 0
  let neutro = 0
  const palavrasMap = new Map<string, number>()

  comments.forEach((comment) => {
    const texto = comment.comentario.toLowerCase()
    let isPositive = false
    let isNegative = false

    positiveWords.forEach((word) => {
      if (texto.includes(word)) {
        isPositive = true
        palavrasMap.set(word, (palavrasMap.get(word) || 0) + 1)
      }
    })

    negativeWords.forEach((word) => {
      if (texto.includes(word)) {
        isNegative = true
        palavrasMap.set(word, (palavrasMap.get(word) || 0) + 1)
      }
    })

    if (isPositive && !isNegative) positivo++
    else if (isNegative && !isPositive) negativo++
    else neutro++

    const words = texto.split(/\s+/).filter((w) => w.length > 4)
    words.forEach((word) => {
      if (!positiveWords.includes(word) && !negativeWords.includes(word)) {
        palavrasMap.set(word, (palavrasMap.get(word) || 0) + 1)
      }
    })
  })

  const palavrasChave = Array.from(palavrasMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([palavra]) => palavra)

  return { positivo, negativo, neutro, palavrasChave }
}

export const revalidate = 0

export default async function ComentariosPage() {
  const supabase = await createClient()

  const { data: comments } = await supabase.from("youtube_comentarios").select("*").limit(1000)

  const { data: videos } = await supabase.from("youtube_videos").select("*")

  const { data: thumbnails } = await supabase.from("miniatura_videos").select("*")

  const videoMap = new Map<string, YouTubeVideo>()
  if (videos) {
    videos.forEach((video: YouTubeVideo) => {
      videoMap.set(video.id_video, video)
    })
  }

  const thumbnailMap = new Map<string, string>()
  if (thumbnails) {
    thumbnails.forEach((thumb: any) => {
      thumbnailMap.set(thumb["Id_ vídeo"], thumb.thumbnail_video)
    })
  }

  const commentsByVideo = new Map<string, YouTubeComment[]>()
  if (comments) {
    comments.forEach((comment: YouTubeComment) => {
      if (!commentsByVideo.has(comment.id_video)) {
        commentsByVideo.set(comment.id_video, [])
      }
      commentsByVideo.get(comment.id_video)!.push(comment)
    })
  }

  const analyses: CommentAnalysis[] = Array.from(commentsByVideo.entries())
    .map(([videoId, videoComments]) => {
      const video = videoMap.get(videoId)
      if (!video) return null

      const analysis = analyzeComments(videoComments)

      return {
        id_video: videoId,
        titulo: video.titulo,
        nome_canal: "Canal",
        total_comentarios: videoComments.length,
        sentimento_positivo: analysis.positivo,
        sentimento_negativo: analysis.negativo,
        sentimento_neutro: analysis.neutro,
        palavras_chave: analysis.palavrasChave,
        thumbnail_video: thumbnailMap.get(videoId),
      }
    })
    .filter((a): a is CommentAnalysis => a !== null)
    .sort((a, b) => b.total_comentarios - a.total_comentarios)

  const totalComments = comments?.length || 0
  const allAnalysis = comments ? analyzeComments(comments) : { positivo: 0, negativo: 0, neutro: 0, palavrasChave: [] }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex items-center gap-3">
          <MessageSquare className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-3xl font-bold text-foreground">Análise de Comentários</h2>
            <p className="text-muted-foreground">Análise de sentimento e palavras-chave dos comentários</p>
          </div>
        </div>

        <GeneralCommentAnalysis
          totalComments={totalComments}
          positivo={allAnalysis.positivo}
          negativo={allAnalysis.negativo}
          neutro={allAnalysis.neutro}
          palavrasChave={allAnalysis.palavrasChave}
        />

        <div>
          <h3 className="text-xl font-semibold mb-4 text-foreground">Análise por Vídeo</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {analyses.map((analysis) => (
              <CommentAnalysisCard key={analysis.id_video} analysis={analysis} />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

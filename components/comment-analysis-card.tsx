import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { CommentAnalysis } from "@/lib/types"
import { MessageSquare, ThumbsUp, ThumbsDown, Minus } from "lucide-react"
import Image from "next/image"

interface CommentAnalysisCardProps {
  analysis: CommentAnalysis
}

export function CommentAnalysisCard({ analysis }: CommentAnalysisCardProps) {
  const total = analysis.sentimento_positivo + analysis.sentimento_negativo + analysis.sentimento_neutro
  const positivoPercent = total > 0 ? ((analysis.sentimento_positivo / total) * 100).toFixed(1) : "0"
  const negativoPercent = total > 0 ? ((analysis.sentimento_negativo / total) * 100).toFixed(1) : "0"
  const neutroPercent = total > 0 ? ((analysis.sentimento_neutro / total) * 100).toFixed(1) : "0"

  return (
    <Card className="bg-card hover:bg-accent/5 transition-colors">
      <CardHeader className="space-y-3">
        {analysis.thumbnail_video && (
          <div className="relative w-full h-40 rounded-lg overflow-hidden">
            <Image
              src={analysis.thumbnail_video || "/placeholder.svg"}
              alt={analysis.titulo}
              fill
              className="object-cover"
            />
          </div>
        )}
        <CardTitle className="text-lg line-clamp-2">{analysis.titulo}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">{analysis.total_comentarios} comentários</span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ThumbsUp className="w-4 h-4 text-green-500" />
              <span className="text-sm">Positivo</span>
            </div>
            <span className="text-sm font-medium">{positivoPercent}%</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ThumbsDown className="w-4 h-4 text-red-500" />
              <span className="text-sm">Negativo</span>
            </div>
            <span className="text-sm font-medium">{negativoPercent}%</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Minus className="w-4 h-4 text-gray-500" />
              <span className="text-sm">Neutro</span>
            </div>
            <span className="text-sm font-medium">{neutroPercent}%</span>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs text-muted-foreground font-medium">Palavras-chave:</p>
          <div className="flex flex-wrap gap-2">
            {analysis.palavras_chave.slice(0, 5).map((palavra, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs">
                {palavra}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

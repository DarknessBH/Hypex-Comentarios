import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ThumbsUp, ThumbsDown, Minus, MessageSquare } from "lucide-react"

interface GeneralCommentAnalysisProps {
  totalComments: number
  positivo: number
  negativo: number
  neutro: number
  palavrasChave: string[]
}

export function GeneralCommentAnalysis({
  totalComments,
  positivo,
  negativo,
  neutro,
  palavrasChave,
}: GeneralCommentAnalysisProps) {
  const total = positivo + negativo + neutro
  const positivoPercent = total > 0 ? ((positivo / total) * 100).toFixed(1) : "0"
  const negativoPercent = total > 0 ? ((negativo / total) * 100).toFixed(1) : "0"
  const neutroPercent = total > 0 ? ((neutro / total) * 100).toFixed(1) : "0"

  return (
    <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <MessageSquare className="w-6 h-6 text-primary" />
          Análise Geral de Todos os Comentários
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Total de Comentários</p>
            <p className="text-3xl font-bold text-foreground">{totalComments.toLocaleString()}</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <ThumbsUp className="w-4 h-4 text-green-500" />
              <p className="text-sm text-muted-foreground">Positivo</p>
            </div>
            <p className="text-3xl font-bold text-green-500">{positivoPercent}%</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <ThumbsDown className="w-4 h-4 text-red-500" />
              <p className="text-sm text-muted-foreground">Negativo</p>
            </div>
            <p className="text-3xl font-bold text-red-500">{negativoPercent}%</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Minus className="w-4 h-4 text-gray-500" />
              <p className="text-sm text-muted-foreground">Neutro</p>
            </div>
            <p className="text-3xl font-bold text-gray-500">{neutroPercent}%</p>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-medium text-foreground">Palavras-chave mais frequentes:</p>
          <div className="flex flex-wrap gap-2">
            {palavrasChave.slice(0, 15).map((palavra, idx) => (
              <Badge key={idx} variant="default" className="text-sm">
                {palavra}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

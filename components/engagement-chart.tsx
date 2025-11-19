"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { TrendingVideo } from "@/lib/types"
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

interface EngagementChartProps {
  videos: TrendingVideo[]
}

export function EngagementChart({ videos }: EngagementChartProps) {
  const chartData = videos.slice(0, 5).map((video, index) => ({
    name: `V${index + 1}`,
    engagement: Number(video.engagement_rate) || 0,
    fullName: video.titulo,
  }))

  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle className="text-foreground">Taxa de Engajamento (%)</CardTitle>
      </CardHeader>
      <CardContent>
        {chartData.length === 0 ? (
          <div className="h-[300px] flex items-center justify-center text-muted-foreground">
            <div className="text-center">
              <p>Nenhum dado disponível</p>
              <p className="text-sm mt-2">Adicione vídeos ao banco de dados para visualizar o gráfico</p>
            </div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.02 0)" />
              <XAxis dataKey="name" stroke="oklch(0.65 0 0)" fontSize={12} tickLine={false} />
              <YAxis stroke="oklch(0.65 0 0)" fontSize={12} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.12 0.02 0)",
                  border: "1px solid oklch(0.25 0.02 0)",
                  borderRadius: "8px",
                  color: "oklch(0.98 0 0)",
                }}
                formatter={(value: number) => [`${value.toFixed(2)}%`, "Engajamento"]}
              />
              <Line
                type="monotone"
                dataKey="engagement"
                stroke="oklch(0.55 0.22 25)"
                strokeWidth={3}
                dot={{ fill: "oklch(0.55 0.22 25)", r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}

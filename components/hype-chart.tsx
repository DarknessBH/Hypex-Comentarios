"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { TrendingVideo } from "@/lib/types"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

interface HypeChartProps {
  videos: TrendingVideo[]
}

export function HypeChart({ videos }: HypeChartProps) {
  const chartData = videos.slice(0, 5).map((video) => ({
    name: video.titulo.length > 20 ? video.titulo.slice(0, 20) + "..." : video.titulo,
    hype: Number(video.hype_score) || 0,
  }))

  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle className="text-foreground">Top 5 Vídeos por Hype Score</CardTitle>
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
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.02 0)" />
              <XAxis dataKey="name" stroke="oklch(0.65 0 0)" fontSize={12} tickLine={false} />
              <YAxis stroke="oklch(0.65 0 0)" fontSize={12} tickLine={false} domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.12 0.02 0)",
                  border: "1px solid oklch(0.25 0.02 0)",
                  borderRadius: "8px",
                  color: "oklch(0.98 0 0)",
                }}
              />
              <Bar dataKey="hype" fill="oklch(0.55 0.22 25)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface TopChannelsChartProps {
  channels: Array<{ nome: string; views: number; videos: number }>
}

export function TopChannelsChart({ channels }: TopChannelsChartProps) {
  const data = channels.map((channel) => ({
    nome: channel.nome.length > 15 ? channel.nome.slice(0, 15) + "..." : channel.nome,
    views: channel.views / 1000000,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top 10 Canais por Visualizações</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="nome" angle={-45} textAnchor="end" height={100} className="text-xs fill-muted-foreground" />
            <YAxis className="text-xs fill-muted-foreground" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
              formatter={(value: number) => [`${value.toFixed(1)}M views`, "Visualizações"]}
            />
            <Bar dataKey="views" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

import { createClient } from "@/lib/supabase/server"
import type { YouTubeChannel, ChannelThumbnail } from "@/lib/types"
import { DashboardHeader } from "@/components/dashboard-header"
import { ChannelGrid } from "@/components/channel-grid"
import { Users } from "lucide-react"

export const revalidate = 0

export default async function CanaisPage() {
  const supabase = await createClient()

  const { data: channels } = await supabase.from("youtube_canais").select("*").order("inscritos", { ascending: false })

  const { data: channelThumbnails } = await supabase.from("miniatura_canal").select("*")

  const thumbnailMap = new Map<string, string>()
  if (channelThumbnails) {
    channelThumbnails.forEach((thumb: ChannelThumbnail) => {
      thumbnailMap.set(thumb.id_canal, thumb.thumbnail_canal)
    })
  }

  const channelsWithThumbs =
    channels?.map((channel: YouTubeChannel) => ({
      ...channel,
      thumbnail: thumbnailMap.get(channel.id_canal),
    })) || []

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex items-center gap-3">
          <Users className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-3xl font-bold text-foreground">Canais Monitorados</h2>
            <p className="text-muted-foreground">{channelsWithThumbs.length} canais analisados</p>
          </div>
        </div>

        <ChannelGrid channels={channelsWithThumbs} />
      </main>
    </div>
  )
}

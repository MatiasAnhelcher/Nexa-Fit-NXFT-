import { createServerClient } from "@/lib/supabase/server"

export async function POST(req: Request) {
  const { userId } = await req.json()

  const supabase = createServerClient()

  try {
    // Get all active leaderboards
    const { data: leaderboards } = await supabase
      .from("leaderboards")
      .select("*")
      .eq("is_active", true)
      .order("name", { ascending: true })

    const enrichedLeaderboards = await Promise.all(
      leaderboards?.map(async (leaderboard) => {
        // Get entries for this leaderboard
        const { data: entries } = await supabase
          .from("leaderboard_entries")
          .select(`
            *,
            user_profiles!inner(full_name, avatar_url)
          `)
          .eq("leaderboard_id", leaderboard.id)
          .order("rank", { ascending: true })
          .limit(100)

        const formattedEntries = entries?.map((entry) => ({
          rank: entry.rank,
          user_id: entry.user_id,
          user_name: entry.user_profiles?.full_name || "Usuario",
          user_avatar: entry.user_profiles?.avatar_url,
          score: entry.score,
          change: 0, // Would need historical data to calculate
        }))

        return {
          ...leaderboard,
          entries: formattedEntries || [],
        }
      }) || [],
    )

    return Response.json({ leaderboards: enrichedLeaderboards })
  } catch (error) {
    console.error("Error fetching leaderboards:", error)
    return Response.json({ error: "Failed to fetch leaderboards" }, { status: 500 })
  }
}

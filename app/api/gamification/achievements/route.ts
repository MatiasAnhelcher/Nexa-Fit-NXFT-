import { createServerClient } from "@/lib/supabase/server"

export async function POST(req: Request) {
  const { userId } = await req.json()

  const supabase = createServerClient()

  try {
    // Get all achievements with user unlock status
    const { data: achievements } = await supabase
      .from("achievements")
      .select(`
        *,
        user_achievements!left(
          unlocked_at,
          progress_data
        )
      `)
      .eq("is_active", true)
      .order("category", { ascending: true })
      .order("rarity", { ascending: false })

    // Get user stats for progress calculation
    const { data: userProfile } = await supabase
      .from("user_profiles")
      .select("current_streak, total_days_completed")
      .eq("id", userId)
      .single()

    const { data: userLevel } = await supabase.from("user_levels").select("total_xp").eq("user_id", userId).single()

    // Calculate progress for locked achievements
    const enrichedAchievements = achievements?.map((achievement) => {
      const userAchievement = achievement.user_achievements?.[0]
      const isUnlocked = !!userAchievement

      let progress = 0
      if (!isUnlocked && achievement.unlock_criteria) {
        const criteria = achievement.unlock_criteria
        const criteriaType = criteria.type
        const targetValue = criteria.value

        switch (criteriaType) {
          case "streak":
            progress = Math.min(((userProfile?.current_streak || 0) / targetValue) * 100, 100)
            break
          case "meals_completed":
            // This would need to be calculated from daily_progress table
            progress = 0 // Placeholder
            break
          case "total_xp":
            progress = Math.min(((userLevel?.total_xp || 0) / targetValue) * 100, 100)
            break
          default:
            progress = 0
        }
      }

      return {
        ...achievement,
        is_unlocked: isUnlocked,
        progress: Math.round(progress),
        unlocked_at: userAchievement?.unlocked_at,
        user_achievements: undefined, // Remove the join data
      }
    })

    return Response.json({ achievements: enrichedAchievements })
  } catch (error) {
    console.error("Error fetching achievements:", error)
    return Response.json({ error: "Failed to fetch achievements" }, { status: 500 })
  }
}

import { createServerClient } from "@/lib/supabase/server"

export async function POST(req: Request) {
  const { mealId, completed } = await req.json()

  const supabase = createServerClient()

  try {
    const { data, error } = await supabase
      .from("daily_meals")
      .update({
        is_completed: completed,
        completed_at: completed ? new Date().toISOString() : null,
      })
      .eq("id", mealId)
      .select()
      .single()

    if (error) throw error

    // Update user progress if meal is completed
    if (completed) {
      await updateUserProgress(supabase, mealId)
    }

    return Response.json({ success: true, meal: data })
  } catch (error) {
    console.error("Error toggling meal completion:", error)
    return Response.json({ error: "Failed to update meal" }, { status: 500 })
  }
}

async function updateUserProgress(supabase: any, mealId: string) {
  // Get meal details
  const { data: meal } = await supabase
    .from("daily_meals")
    .select(`
      *,
      meal_plan:user_meal_plans(user_id)
    `)
    .eq("id", mealId)
    .single()

  if (!meal) return

  const userId = meal.meal_plan.user_id
  const date = meal.date

  // Check if daily progress record exists
  const { data: existingProgress } = await supabase
    .from("daily_progress")
    .select("*")
    .eq("user_id", userId)
    .eq("date", date)
    .single()

  // Get all meals for this day
  const { data: dayMeals } = await supabase
    .from("daily_meals")
    .select("*")
    .eq("meal_plan_id", meal.meal_plan_id)
    .eq("date", date)

  // Calculate completion status for each meal type
  const mealCompletions = {
    breakfast_completed: dayMeals?.some((m) => m.meal_type === "breakfast" && m.is_completed) || false,
    lunch_completed: dayMeals?.some((m) => m.meal_type === "lunch" && m.is_completed) || false,
    dinner_completed: dayMeals?.some((m) => m.meal_type === "dinner" && m.is_completed) || false,
    snacks_completed: dayMeals?.some((m) => m.meal_type === "snack" && m.is_completed) || false,
  }

  const allCompleted = Object.values(mealCompletions).every(Boolean)

  if (existingProgress) {
    // Update existing progress
    await supabase
      .from("daily_progress")
      .update({
        ...mealCompletions,
        day_completed: allCompleted,
        updated_at: new Date().toISOString(),
      })
      .eq("id", existingProgress.id)
  } else {
    // Create new progress record
    await supabase.from("daily_progress").insert({
      user_id: userId,
      date: date,
      ...mealCompletions,
      day_completed: allCompleted,
    })
  }

  // Update user streak if day is completed
  if (allCompleted) {
    await updateUserStreak(supabase, userId, date)
  }
}

async function updateUserStreak(supabase: any, userId: string, completedDate: string) {
  const { data: profile } = await supabase
    .from("user_profiles")
    .select("current_streak, longest_streak, total_days_completed")
    .eq("id", userId)
    .single()

  if (!profile) return

  const newTotalDays = (profile.total_days_completed || 0) + 1
  const newCurrentStreak = (profile.current_streak || 0) + 1
  const newLongestStreak = Math.max(profile.longest_streak || 0, newCurrentStreak)

  await supabase
    .from("user_profiles")
    .update({
      current_streak: newCurrentStreak,
      longest_streak: newLongestStreak,
      total_days_completed: newTotalDays,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId)
}

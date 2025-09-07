import { createServerClient } from "@/lib/supabase/server"
import { format, subDays, startOfWeek, endOfWeek, subWeeks, subMonths } from "date-fns"

export async function POST(req: Request) {
  const { userId, period } = await req.json()

  const supabase = createServerClient()

  try {
    const analyticsData = await generateAnalyticsData(supabase, userId, period)
    return Response.json(analyticsData)
  } catch (error) {
    console.error("Error generating analytics:", error)
    return Response.json({ error: "Failed to generate analytics" }, { status: 500 })
  }
}

async function generateAnalyticsData(supabase: any, userId: string, period: string) {
  const today = new Date()
  let startDate: Date

  // Determine date range based on period
  switch (period) {
    case "week":
      startDate = subWeeks(today, 4) // Last 4 weeks
      break
    case "quarter":
      startDate = subMonths(today, 3) // Last 3 months
      break
    default: // month
      startDate = subWeeks(today, 12) // Last 12 weeks
  }

  // Get weekly progress data
  const weeklyProgress = await getWeeklyProgress(supabase, userId, startDate, today)

  // Get meal type distribution
  const mealTypeDistribution = await getMealTypeDistribution(supabase, userId, startDate, today)

  // Get streak history
  const streakHistory = await getStreakHistory(supabase, userId, startDate, today)

  // Get current goals
  const { data: currentGoals } = await supabase
    .from("user_goals")
    .select("*")
    .eq("user_id", userId)
    .eq("status", "active")

  // Get milestones
  const { data: milestones } = await supabase
    .from("progress_milestones")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })

  // Get weekly challenge
  const weekStart = startOfWeek(today, { weekStartsOn: 1 })
  const { data: weeklyChallenge } = await supabase
    .from("weekly_challenges")
    .select("*")
    .eq("user_id", userId)
    .eq("week_start_date", format(weekStart, "yyyy-MM-dd"))
    .single()

  // Generate behavior insights
  const behaviorInsights = await generateBehaviorInsights(supabase, userId, weeklyProgress, mealTypeDistribution)

  return {
    weeklyProgress,
    monthlyTrends: [], // Could be implemented for longer-term trends
    mealTypeDistribution,
    streakHistory,
    currentGoals: currentGoals || [],
    milestones: milestones || [],
    weeklyChallenge,
    behaviorInsights,
  }
}

async function getWeeklyProgress(supabase: any, userId: string, startDate: Date, endDate: Date) {
  const { data: dailyProgress } = await supabase
    .from("daily_progress")
    .select("*")
    .eq("user_id", userId)
    .gte("date", format(startDate, "yyyy-MM-dd"))
    .lte("date", format(endDate, "yyyy-MM-dd"))
    .order("date", { ascending: true })

  if (!dailyProgress || dailyProgress.length === 0) return []

  // Group by weeks
  const weeklyData = []
  let currentWeekStart = startOfWeek(startDate, { weekStartsOn: 1 })

  while (currentWeekStart <= endDate) {
    const weekEnd = endOfWeek(currentWeekStart, { weekStartsOn: 1 })
    const weekData = dailyProgress.filter((day) => {
      const dayDate = new Date(day.date)
      return dayDate >= currentWeekStart && dayDate <= weekEnd
    })

    const completedDays = weekData.filter((day) => day.day_completed).length
    const totalDays = weekData.length
    const completionRate = totalDays > 0 ? (completedDays / 7) * 100 : 0 // Always out of 7 days

    weeklyData.push({
      week: format(currentWeekStart, "MMM dd"),
      completed_days: completedDays,
      total_days: Math.min(totalDays, 7),
      completion_rate: completionRate,
      breakfast_completion: weekData.filter((d) => d.breakfast_completed).length,
      lunch_completion: weekData.filter((d) => d.lunch_completed).length,
      dinner_completion: weekData.filter((d) => d.dinner_completed).length,
      snacks_completion: weekData.filter((d) => d.snacks_completed).length,
    })

    currentWeekStart = subDays(currentWeekStart, -7)
  }

  return weeklyData
}

async function getMealTypeDistribution(supabase: any, userId: string, startDate: Date, endDate: Date) {
  const { data: dailyProgress } = await supabase
    .from("daily_progress")
    .select("*")
    .eq("user_id", userId)
    .gte("date", format(startDate, "yyyy-MM-dd"))
    .lte("date", format(endDate, "yyyy-MM-dd"))

  if (!dailyProgress || dailyProgress.length === 0) return []

  const totalDays = dailyProgress.length

  return [
    {
      name: "Desayuno",
      completion_rate: Math.round((dailyProgress.filter((d) => d.breakfast_completed).length / totalDays) * 100),
      color: "#f59e0b",
    },
    {
      name: "Almuerzo",
      completion_rate: Math.round((dailyProgress.filter((d) => d.lunch_completed).length / totalDays) * 100),
      color: "#10b981",
    },
    {
      name: "Cena",
      completion_rate: Math.round((dailyProgress.filter((d) => d.dinner_completed).length / totalDays) * 100),
      color: "#8b5cf6",
    },
    {
      name: "Snacks",
      completion_rate: Math.round((dailyProgress.filter((d) => d.snacks_completed).length / totalDays) * 100),
      color: "#06b6d4",
    },
  ]
}

async function getStreakHistory(supabase: any, userId: string, startDate: Date, endDate: Date) {
  const { data: dailyProgress } = await supabase
    .from("daily_progress")
    .select("*")
    .eq("user_id", userId)
    .gte("date", format(startDate, "yyyy-MM-dd"))
    .lte("date", format(endDate, "yyyy-MM-dd"))
    .order("date", { ascending: true })

  if (!dailyProgress || dailyProgress.length === 0) return []

  // Calculate streaks by week
  const weeklyStreaks = []
  let currentWeekStart = startOfWeek(startDate, { weekStartsOn: 1 })

  while (currentWeekStart <= endDate) {
    const weekEnd = endOfWeek(currentWeekStart, { weekStartsOn: 1 })
    const weekData = dailyProgress
      .filter((day) => {
        const dayDate = new Date(day.date)
        return dayDate >= currentWeekStart && dayDate <= weekEnd
      })
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

    let maxStreak = 0
    let currentStreak = 0

    for (const day of weekData) {
      if (day.day_completed) {
        currentStreak++
        maxStreak = Math.max(maxStreak, currentStreak)
      } else {
        currentStreak = 0
      }
    }

    weeklyStreaks.push({
      period: format(currentWeekStart, "MMM dd"),
      streak_length: maxStreak,
    })

    currentWeekStart = subDays(currentWeekStart, -7)
  }

  return weeklyStreaks
}

async function generateBehaviorInsights(
  supabase: any,
  userId: string,
  weeklyProgress: any[],
  mealTypeDistribution: any[],
) {
  const insights = []

  // Analyze completion trends
  if (weeklyProgress.length >= 2) {
    const recentWeeks = weeklyProgress.slice(-2)
    const trend = recentWeeks[1].completion_rate - recentWeeks[0].completion_rate

    if (trend > 10) {
      insights.push({
        title: "Tendencia Positiva",
        description: `Tu tasa de completación ha mejorado ${trend.toFixed(1)}% en la última semana. ¡Excelente progreso!`,
        confidence_score: 0.85,
      })
    } else if (trend < -10) {
      insights.push({
        title: "Área de Mejora",
        description: `Tu tasa de completación ha bajado ${Math.abs(trend).toFixed(1)}% esta semana. Considera ajustar tu plan.`,
        confidence_score: 0.8,
      })
    }
  }

  // Analyze meal type patterns
  const lowestMeal = mealTypeDistribution.reduce((min, meal) =>
    meal.completion_rate < min.completion_rate ? meal : min,
  )

  if (lowestMeal && lowestMeal.completion_rate < 70) {
    insights.push({
      title: "Comida Desafiante Identificada",
      description: `${lowestMeal.name} es tu comida más difícil de completar (${lowestMeal.completion_rate}%). Considera simplificar estas recetas.`,
      confidence_score: 0.9,
    })
  }

  // Analyze consistency
  const avgCompletion = weeklyProgress.reduce((sum, week) => sum + week.completion_rate, 0) / weeklyProgress.length
  const variance =
    weeklyProgress.reduce((sum, week) => sum + Math.pow(week.completion_rate - avgCompletion, 2), 0) /
    weeklyProgress.length

  if (variance < 100) {
    // Low variance = consistent
    insights.push({
      title: "Consistencia Excelente",
      description: "Mantienes un nivel de completación muy consistente semana tras semana. ¡Sigue así!",
      confidence_score: 0.95,
    })
  }

  return insights
}

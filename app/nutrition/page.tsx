import { createServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { MealPlanCalendar } from "@/components/nutrition/meal-plan-calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, Target, TrendingUp, Utensils } from "lucide-react"

export default async function NutritionPage() {
  const supabase = createServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/auth/login")

  const { data: profile } = await supabase.from("user_profiles").select("*").eq("id", user.id).single()

  // Get current week stats
  const today = new Date()
  const weekStart = new Date(today.setDate(today.getDate() - today.getDay() + 1))

  const { data: weekProgress } = await supabase
    .from("daily_progress")
    .select("*")
    .eq("user_id", user.id)
    .gte("date", weekStart.toISOString().split("T")[0])
    .order("date", { ascending: true })

  const completedDays = weekProgress?.filter((day) => day.day_completed).length || 0
  const weeklyCompletion = weekProgress?.length ? (completedDays / 7) * 100 : 0

  return (
    <div className="container mx-auto p-4 max-w-7xl">
      <div className="space-y-6">
        {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Target className="w-4 h-4 text-purple-600" />
                Objetivo Diario
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{profile?.daily_calories || 2000}</div>
              <p className="text-xs text-gray-500">calorías</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <CalendarDays className="w-4 h-4 text-blue-600" />
                Esta Semana
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedDays}/7</div>
              <p className="text-xs text-gray-500">días completados</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                Racha Actual
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{profile?.current_streak || 0}</div>
              <p className="text-xs text-gray-500">días consecutivos</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Utensils className="w-4 h-4 text-orange-600" />
                Progreso Semanal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round(weeklyCompletion)}%</div>
              <p className="text-xs text-gray-500">completado</p>
            </CardContent>
          </Card>
        </div>

        {/* User Info */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Plan Nutricional Personalizado</CardTitle>
              <div className="flex gap-2">
                <Badge variant="outline">{profile?.goal}</Badge>
                <Badge variant="outline">{profile?.activity_level}</Badge>
                {profile?.dietary_restrictions && profile.dietary_restrictions.length > 0 && (
                  <Badge variant="secondary">{profile.dietary_restrictions.join(", ")}</Badge>
                )}
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Weekly Meal Calendar */}
        <MealPlanCalendar userId={user.id} />
      </div>
    </div>
  )
}

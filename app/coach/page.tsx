import { createServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { CoachChat } from "@/components/ai-coach/coach-chat"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Zap, Target, TrendingUp } from "lucide-react"

export default async function CoachPage() {
  const supabase = createServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/auth/login")

  const { data: profile } = await supabase.from("user_profiles").select("*").eq("id", user.id).single()

  const { data: todayProgress } = await supabase
    .from("daily_progress")
    .select("*")
    .eq("user_id", user.id)
    .eq("date", new Date().toISOString().split("T")[0])
    .single()

  const completedMeals = todayProgress
    ? [
        todayProgress.breakfast_completed,
        todayProgress.lunch_completed,
        todayProgress.dinner_completed,
        todayProgress.snacks_completed,
      ].filter(Boolean).length
    : 0

  return (
    <div className="container mx-auto p-4 max-w-6xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Coach Features */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-600" />
                Tu Coach Personal
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
                  <Zap className="w-4 h-4 text-purple-600" />
                  <div>
                    <p className="font-medium text-sm">Análisis Inteligente</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Basado en tu progreso diario</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                  <Target className="w-4 h-4 text-blue-600" />
                  <div>
                    <p className="font-medium text-sm">Consejos Personalizados</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Adaptados a tu objetivo: {profile?.goal}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <div>
                    <p className="font-medium text-sm">Motivación Continua</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Celebra tus logros contigo</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Progreso de Hoy</span>
                  <Badge variant={completedMeals >= 3 ? "default" : "secondary"}>{completedMeals}/4 comidas</Badge>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(completedMeals / 4) * 100}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chat Interface */}
        <div className="lg:col-span-2">
          <CoachChat userId={user.id} userName={profile?.full_name || user.email?.split("@")[0]} />
        </div>
      </div>
    </div>
  )
}

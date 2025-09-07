import { createServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { AchievementShowcase } from "@/components/gamification/achievement-showcase"
import { SocialLeaderboard } from "@/components/gamification/social-leaderboard"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Users, Award, Zap } from "lucide-react"

export default async function SocialPage() {
  const supabase = createServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/auth/login")

  // Get user level and stats
  const { data: userLevel } = await supabase.from("user_levels").select("*").eq("user_id", user.id).single()

  const { data: userProfile } = await supabase
    .from("user_profiles")
    .select("current_streak, total_days_completed")
    .eq("id", user.id)
    .single()

  // Get achievement count
  const { data: achievementCount } = await supabase
    .from("user_achievements")
    .select("id", { count: "exact" })
    .eq("user_id", user.id)

  return (
    <div className="container mx-auto p-4 max-w-7xl">
      <div className="space-y-6">
        {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Zap className="w-4 h-4 text-purple-600" />
                Nivel Actual
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userLevel?.current_level || 1}</div>
              <p className="text-xs text-gray-500">{userLevel?.level_title || "Principiante"}</p>
              <Badge variant="outline" className="mt-1 text-xs">
                {userLevel?.total_xp || 0} XP
              </Badge>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Trophy className="w-4 h-4 text-yellow-600" />
                Logros
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{achievementCount?.count || 0}</div>
              <p className="text-xs text-gray-500">desbloqueados</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Award className="w-4 h-4 text-green-600" />
                Racha Actual
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userProfile?.current_streak || 0}</div>
              <p className="text-xs text-gray-500">días consecutivos</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-600" />
                Días Totales
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userProfile?.total_days_completed || 0}</div>
              <p className="text-xs text-gray-500">completados</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="achievements" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="achievements">Logros</TabsTrigger>
            <TabsTrigger value="leaderboards">Rankings</TabsTrigger>
            <TabsTrigger value="challenges">Desafíos</TabsTrigger>
          </TabsList>

          <TabsContent value="achievements">
            <AchievementShowcase userId={user.id} />
          </TabsContent>

          <TabsContent value="leaderboards">
            <SocialLeaderboard userId={user.id} />
          </TabsContent>

          <TabsContent value="challenges">
            <Card>
              <CardHeader>
                <CardTitle>Desafíos Sociales</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-500">
                  <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Los desafíos sociales estarán disponibles próximamente</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, Star, Users, Zap, Lock } from "lucide-react"

interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  category: string
  rarity: string
  xp_reward: number
  unlock_criteria: any
  is_unlocked?: boolean
  progress?: number
  unlocked_at?: string
}

interface AchievementShowcaseProps {
  userId: string
}

const rarityColors = {
  common: "bg-gray-100 text-gray-800 border-gray-300",
  rare: "bg-blue-100 text-blue-800 border-blue-300",
  epic: "bg-purple-100 text-purple-800 border-purple-300",
  legendary: "bg-yellow-100 text-yellow-800 border-yellow-300",
}

const categoryIcons = {
  streak: Zap,
  completion: Trophy,
  social: Users,
  special: Star,
}

export function AchievementShowcase({ userId }: AchievementShowcaseProps) {
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  useEffect(() => {
    fetchAchievements()
  }, [userId])

  const fetchAchievements = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/gamification/achievements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      })
      const data = await response.json()
      setAchievements(data.achievements || [])
    } catch (error) {
      console.error("Error fetching achievements:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredAchievements = achievements.filter((achievement) =>
    selectedCategory === "all" ? true : achievement.category === selectedCategory,
  )

  const unlockedCount = achievements.filter((a) => a.is_unlocked).length
  const totalXP = achievements.filter((a) => a.is_unlocked).reduce((sum, a) => sum + a.xp_reward, 0)

  const categories = [
    { key: "all", label: "Todos", count: achievements.length },
    { key: "streak", label: "Rachas", count: achievements.filter((a) => a.category === "streak").length },
    { key: "completion", label: "Completación", count: achievements.filter((a) => a.category === "completion").length },
    { key: "social", label: "Social", count: achievements.filter((a) => a.category === "social").length },
    { key: "special", label: "Especiales", count: achievements.filter((a) => a.category === "special").length },
  ]

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-16 bg-gray-200 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Logros Desbloqueados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{unlockedCount}</div>
            <p className="text-xs text-gray-500">de {achievements.length} disponibles</p>
            <Progress value={(unlockedCount / achievements.length) * 100} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">XP por Logros</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalXP.toLocaleString()}</div>
            <p className="text-xs text-gray-500">experiencia ganada</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Rareza Más Alta</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {achievements.some((a) => a.is_unlocked && a.rarity === "legendary")
                ? "Legendario"
                : achievements.some((a) => a.is_unlocked && a.rarity === "epic")
                  ? "Épico"
                  : achievements.some((a) => a.is_unlocked && a.rarity === "rare")
                    ? "Raro"
                    : "Común"}
            </div>
            <p className="text-xs text-gray-500">logro más raro</p>
          </CardContent>
        </Card>
      </div>

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="grid w-full grid-cols-5">
          {categories.map((category) => (
            <TabsTrigger key={category.key} value={category.key} className="text-xs">
              {category.label}
              <Badge variant="secondary" className="ml-1 text-xs">
                {category.count}
              </Badge>
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={selectedCategory} className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAchievements.map((achievement) => {
              const IconComponent = categoryIcons[achievement.category as keyof typeof categoryIcons] || Trophy
              const isLocked = !achievement.is_unlocked

              return (
                <Card
                  key={achievement.id}
                  className={`relative transition-all hover:shadow-md ${
                    isLocked ? "opacity-60" : "ring-1 ring-green-200"
                  }`}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            isLocked ? "bg-gray-100" : "bg-gradient-to-r from-purple-500 to-pink-500"
                          }`}
                        >
                          {isLocked ? (
                            <Lock className="w-6 h-6 text-gray-400" />
                          ) : (
                            <span className="text-2xl">{achievement.icon}</span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-base truncate">{achievement.name}</CardTitle>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge
                              variant="outline"
                              className={`text-xs ${rarityColors[achievement.rarity as keyof typeof rarityColors]}`}
                            >
                              {achievement.rarity}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              +{achievement.xp_reward} XP
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <IconComponent className="w-4 h-4 text-gray-400" />
                    </div>
                  </CardHeader>

                  <CardContent>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{achievement.description}</p>

                    {/* Progress Bar for Locked Achievements */}
                    {isLocked && achievement.progress !== undefined && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>Progreso</span>
                          <span>
                            {achievement.progress}% / {achievement.unlock_criteria?.value || "?"}
                          </span>
                        </div>
                        <Progress value={achievement.progress} className="h-2" />
                      </div>
                    )}

                    {/* Unlock Date for Unlocked Achievements */}
                    {!isLocked && achievement.unlocked_at && (
                      <div className="text-xs text-green-600 font-medium">
                        Desbloqueado el {new Date(achievement.unlocked_at).toLocaleDateString()}
                      </div>
                    )}
                  </CardContent>

                  {/* Rarity Glow Effect */}
                  {!isLocked && achievement.rarity === "legendary" && (
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-yellow-400/20 to-orange-400/20 pointer-events-none" />
                  )}
                  {!isLocked && achievement.rarity === "epic" && (
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-400/20 to-pink-400/20 pointer-events-none" />
                  )}
                </Card>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

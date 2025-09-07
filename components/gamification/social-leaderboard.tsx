"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Trophy, Medal, Award, TrendingUp, Users, Zap } from "lucide-react"

interface LeaderboardEntry {
  rank: number
  user_id: string
  user_name: string
  user_avatar?: string
  score: number
  change?: number // position change from last period
}

interface Leaderboard {
  id: string
  name: string
  description: string
  leaderboard_type: string
  period_type: string
  entries: LeaderboardEntry[]
}

interface SocialLeaderboardProps {
  userId: string
}

export function SocialLeaderboard({ userId }: SocialLeaderboardProps) {
  const [leaderboards, setLeaderboards] = useState<Leaderboard[]>([])
  const [selectedBoard, setSelectedBoard] = useState<string>("weekly_streak")
  const [loading, setLoading] = useState(true)
  const [userRank, setUserRank] = useState<number | null>(null)

  useEffect(() => {
    fetchLeaderboards()
  }, [userId])

  const fetchLeaderboards = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/gamification/leaderboards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      })
      const data = await response.json()
      setLeaderboards(data.leaderboards || [])

      // Find user's rank in current leaderboard
      const currentBoard = data.leaderboards?.find((lb: Leaderboard) => lb.leaderboard_type === selectedBoard)
      const userEntry = currentBoard?.entries?.find((entry: LeaderboardEntry) => entry.user_id === userId)
      setUserRank(userEntry?.rank || null)
    } catch (error) {
      console.error("Error fetching leaderboards:", error)
    } finally {
      setLoading(false)
    }
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-yellow-500" />
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />
      case 3:
        return <Award className="w-5 h-5 text-amber-600" />
      default:
        return <span className="w-5 h-5 flex items-center justify-center text-sm font-bold text-gray-500">#{rank}</span>
    }
  }

  const getRankBadgeColor = (rank: number) => {
    if (rank <= 3) return "bg-gradient-to-r from-yellow-400 to-orange-500 text-white"
    if (rank <= 10) return "bg-gradient-to-r from-purple-400 to-pink-500 text-white"
    return "bg-gray-100 text-gray-700"
  }

  const getChangeIndicator = (change?: number) => {
    if (!change) return null
    if (change > 0)
      return (
        <div className="flex items-center gap-1 text-green-600">
          <TrendingUp className="w-3 h-3" />
          <span className="text-xs">+{change}</span>
        </div>
      )
    if (change < 0)
      return (
        <div className="flex items-center gap-1 text-red-600">
          <TrendingUp className="w-3 h-3 rotate-180" />
          <span className="text-xs">{change}</span>
        </div>
      )
    return <span className="text-xs text-gray-500">-</span>
  }

  const currentLeaderboard = leaderboards.find((lb) => lb.leaderboard_type === selectedBoard)

  if (loading) {
    return (
      <div className="space-y-4">
        <Card className="animate-pulse">
          <CardContent className="p-6">
            <div className="h-64 bg-gray-200 rounded"></div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* User's Current Rank */}
      {userRank && (
        <Card className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`px-3 py-1 rounded-full ${getRankBadgeColor(userRank)}`}>
                  <span className="font-bold">#{userRank}</span>
                </div>
                <div>
                  <h3 className="font-semibold">Tu Posición Actual</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{currentLeaderboard?.name || "Ranking"}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">
                  {currentLeaderboard?.entries?.find((e) => e.user_id === userId)?.score || 0}
                </div>
                <p className="text-xs text-gray-500">puntos</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Leaderboard Tabs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            Clasificaciones
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedBoard} onValueChange={setSelectedBoard}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="weekly_streak" className="text-xs">
                <Zap className="w-3 h-3 mr-1" />
                Rachas
              </TabsTrigger>
              <TabsTrigger value="monthly_completion" className="text-xs">
                <TrendingUp className="w-3 h-3 mr-1" />
                Completación
              </TabsTrigger>
              <TabsTrigger value="all_time_xp" className="text-xs">
                <Award className="w-3 h-3 mr-1" />
                XP Total
              </TabsTrigger>
              <TabsTrigger value="challenges_won" className="text-xs">
                <Users className="w-3 h-3 mr-1" />
                Desafíos
              </TabsTrigger>
            </TabsList>

            {leaderboards.map((leaderboard) => (
              <TabsContent key={leaderboard.id} value={leaderboard.leaderboard_type} className="mt-6">
                <div className="space-y-1">
                  {leaderboard.entries?.slice(0, 20).map((entry, index) => (
                    <div
                      key={entry.user_id}
                      className={`flex items-center gap-4 p-3 rounded-lg transition-colors ${
                        entry.user_id === userId
                          ? "bg-purple-50 dark:bg-purple-950/20 ring-1 ring-purple-200"
                          : "hover:bg-gray-50 dark:hover:bg-gray-800"
                      }`}
                    >
                      {/* Rank */}
                      <div className="flex items-center justify-center w-8">{getRankIcon(entry.rank)}</div>

                      {/* User Info */}
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={entry.user_avatar || "/placeholder.svg"} />
                          <AvatarFallback className="text-xs">{entry.user_name?.charAt(0) || "U"}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{entry.user_name}</p>
                          {entry.user_id === userId && (
                            <Badge variant="secondary" className="text-xs">
                              Tú
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Score */}
                      <div className="text-right">
                        <div className="font-bold">{entry.score.toLocaleString()}</div>
                        {getChangeIndicator(entry.change)}
                      </div>
                    </div>
                  ))}

                  {(!leaderboard.entries || leaderboard.entries.length === 0) && (
                    <div className="text-center py-8 text-gray-500">
                      <Trophy className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No hay datos disponibles para este ranking</p>
                    </div>
                  )}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

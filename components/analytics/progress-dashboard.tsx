"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  TrendingUp,
  TrendingDown,
  Target,
  Calendar,
  Award,
  BarChart3,
  LucidePieChart,
  Download,
  Zap,
} from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Cell,
  Pie,
} from "recharts"

interface ProgressDashboardProps {
  userId: string
}

interface AnalyticsData {
  weeklyProgress: any[]
  monthlyTrends: any[]
  mealTypeDistribution: any[]
  streakHistory: any[]
  currentGoals: any[]
  milestones: any[]
  weeklyChallenge: any
  behaviorInsights: any[]
}

const COLORS = ["#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444"]

export function ProgressDashboard({ userId }: ProgressDashboardProps) {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedPeriod, setSelectedPeriod] = useState<"week" | "month" | "quarter">("month")

  useEffect(() => {
    fetchAnalyticsData()
  }, [userId, selectedPeriod])

  const fetchAnalyticsData = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/analytics/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, period: selectedPeriod }),
      })
      const data = await response.json()
      setAnalyticsData(data)
    } catch (error) {
      console.error("Error fetching analytics:", error)
    } finally {
      setLoading(false)
    }
  }

  const exportReport = async () => {
    try {
      const response = await fetch("/api/analytics/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, period: selectedPeriod }),
      })
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `nexafit-report-${selectedPeriod}.pdf`
      a.click()
    } catch (error) {
      console.error("Error exporting report:", error)
    }
  }

  if (loading || !analyticsData) {
    return (
      <div className="space-y-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            </CardHeader>
            <CardContent>
              <div className="h-32 bg-gray-200 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  const completionTrend =
    analyticsData.weeklyProgress?.length > 1
      ? analyticsData.weeklyProgress[analyticsData.weeklyProgress.length - 1]?.completion_rate -
        analyticsData.weeklyProgress[analyticsData.weeklyProgress.length - 2]?.completion_rate
      : 0

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold">Análisis de Progreso</h2>
          <p className="text-gray-500">Insights detallados de tu journey nutricional</p>
        </div>

        <div className="flex items-center gap-4">
          <Tabs value={selectedPeriod} onValueChange={(value) => setSelectedPeriod(value as any)}>
            <TabsList>
              <TabsTrigger value="week">Semana</TabsTrigger>
              <TabsTrigger value="month">Mes</TabsTrigger>
              <TabsTrigger value="quarter">Trimestre</TabsTrigger>
            </TabsList>
          </Tabs>

          <Button variant="outline" onClick={exportReport}>
            <Download className="w-4 h-4 mr-2" />
            Exportar Reporte
          </Button>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Target className="w-4 h-4 text-purple-600" />
              Tasa de Completación
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">
                {analyticsData.weeklyProgress?.[analyticsData.weeklyProgress.length - 1]?.completion_rate?.toFixed(1) ||
                  0}
                %
              </span>
              {completionTrend !== 0 && (
                <div className={`flex items-center gap-1 ${completionTrend > 0 ? "text-green-600" : "text-red-600"}`}>
                  {completionTrend > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  <span className="text-xs">{Math.abs(completionTrend).toFixed(1)}%</span>
                </div>
              )}
            </div>
            <Progress
              value={analyticsData.weeklyProgress?.[analyticsData.weeklyProgress.length - 1]?.completion_rate || 0}
              className="mt-2"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Zap className="w-4 h-4 text-orange-600" />
              Racha Más Larga
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.max(...(analyticsData.streakHistory?.map((s) => s.streak_length) || [0]))} días
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Actual: {analyticsData.streakHistory?.[analyticsData.streakHistory.length - 1]?.streak_length || 0} días
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              Días Activos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analyticsData.weeklyProgress?.reduce((sum, week) => sum + (week.completed_days || 0), 0) || 0}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              De {analyticsData.weeklyProgress?.reduce((sum, week) => sum + (week.total_days || 0), 0) || 0} días
              totales
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Award className="w-4 h-4 text-green-600" />
              Logros Desbloqueados
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analyticsData.milestones?.filter((m) => m.is_achieved).length || 0}
            </div>
            <p className="text-xs text-gray-500 mt-1">De {analyticsData.milestones?.length || 0} disponibles</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Analytics Tabs */}
      <Tabs defaultValue="trends" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="trends">Tendencias</TabsTrigger>
          <TabsTrigger value="patterns">Patrones</TabsTrigger>
          <TabsTrigger value="goals">Objetivos</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="trends" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Completion Trend Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Progreso de Completación
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={analyticsData.weeklyProgress}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="completion_rate"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                      dot={{ fill: "#8b5cf6" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Meal Type Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LucidePieChart className="w-5 h-5" />
                  Distribución por Comida
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={analyticsData.mealTypeDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="completion_rate"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {analyticsData.mealTypeDistribution?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Streak History */}
          <Card>
            <CardHeader>
              <CardTitle>Historial de Rachas</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={analyticsData.streakHistory}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="period" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="streak_length" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="patterns" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Behavior Patterns */}
            <Card>
              <CardHeader>
                <CardTitle>Patrones de Comportamiento</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {analyticsData.behaviorInsights?.map((insight, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{insight.title}</h4>
                      <Badge variant="outline">{(insight.confidence_score * 100).toFixed(0)}% confianza</Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{insight.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Weekly Challenge */}
            {analyticsData.weeklyChallenge && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Desafío Semanal
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium">{analyticsData.weeklyChallenge.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {analyticsData.weeklyChallenge.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progreso</span>
                      <span>
                        {analyticsData.weeklyChallenge.current_progress} / {analyticsData.weeklyChallenge.target_value}
                      </span>
                    </div>
                    <Progress
                      value={
                        (analyticsData.weeklyChallenge.current_progress / analyticsData.weeklyChallenge.target_value) *
                        100
                      }
                    />
                  </div>

                  {analyticsData.weeklyChallenge.is_completed && (
                    <Badge className="w-full justify-center">
                      ¡Desafío Completado! +{analyticsData.weeklyChallenge.reward_points} puntos
                    </Badge>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="goals" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {analyticsData.currentGoals?.map((goal) => (
              <Card key={goal.id}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{goal.goal_type.replace("_", " ").toUpperCase()}</span>
                    <Badge variant={goal.status === "active" ? "default" : "secondary"}>{goal.status}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progreso</span>
                      <span>
                        {goal.current_value} / {goal.target_value} {goal.unit}
                      </span>
                    </div>
                    <Progress value={(goal.current_value / goal.target_value) * 100} />
                  </div>

                  {goal.target_date && (
                    <p className="text-sm text-gray-500">
                      Fecha objetivo: {new Date(goal.target_date).toLocaleDateString()}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          {/* Milestones */}
          <Card>
            <CardHeader>
              <CardTitle>Logros y Hitos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {analyticsData.milestones?.map((milestone) => (
                  <div
                    key={milestone.id}
                    className={`p-4 rounded-lg border ${
                      milestone.is_achieved
                        ? "bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-800"
                        : "bg-gray-50 border-gray-200 dark:bg-gray-800 dark:border-gray-700"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Award className={`w-5 h-5 ${milestone.is_achieved ? "text-green-600" : "text-gray-400"}`} />
                      <h4 className="font-medium">{milestone.title}</h4>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{milestone.description}</p>
                    {milestone.target_value && (
                      <div className="text-xs text-gray-500">
                        {milestone.achieved_value || 0} / {milestone.target_value}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

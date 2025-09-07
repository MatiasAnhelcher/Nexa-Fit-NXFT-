"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChefHat, Clock, Users, ShoppingCart, RefreshCw } from "lucide-react"
import { format, startOfWeek, addDays, isSameDay, parseISO } from "date-fns"
import { es } from "date-fns/locale"

interface Recipe {
  id: string
  name: string
  meal_type: string
  prep_time_minutes: number
  cook_time_minutes: number
  servings: number
  total_calories: number
  total_protein: number
  total_carbs: number
  total_fat: number
  difficulty_level: number
  is_premium: boolean
}

interface DailyMeal {
  id: string
  date: string
  meal_type: string
  recipe: Recipe
  is_completed: boolean
}

interface MealPlanCalendarProps {
  userId: string
  weekStart?: Date
}

const mealTypes = [
  { key: "breakfast", label: "Desayuno", icon: "🌅", color: "bg-orange-100 text-orange-800" },
  { key: "lunch", label: "Almuerzo", icon: "☀️", color: "bg-yellow-100 text-yellow-800" },
  { key: "dinner", label: "Cena", icon: "🌙", color: "bg-blue-100 text-blue-800" },
  { key: "snack", label: "Snack", icon: "🍎", color: "bg-green-100 text-green-800" },
]

export function MealPlanCalendar({ userId, weekStart = new Date() }: MealPlanCalendarProps) {
  const [currentWeek, setCurrentWeek] = useState(startOfWeek(weekStart, { weekStartsOn: 1 }))
  const [dailyMeals, setDailyMeals] = useState<DailyMeal[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedMeal, setSelectedMeal] = useState<DailyMeal | null>(null)

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(currentWeek, i))

  useEffect(() => {
    fetchWeeklyMeals()
  }, [currentWeek, userId])

  const fetchWeeklyMeals = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/nutrition/weekly-meals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          weekStart: format(currentWeek, "yyyy-MM-dd"),
        }),
      })
      const data = await response.json()
      setDailyMeals(data.meals || [])
    } catch (error) {
      console.error("Error fetching weekly meals:", error)
    } finally {
      setLoading(false)
    }
  }

  const getMealsForDay = (date: Date) => {
    return dailyMeals.filter((meal) => isSameDay(parseISO(meal.date), date))
  }

  const toggleMealCompletion = async (mealId: string, completed: boolean) => {
    try {
      await fetch("/api/nutrition/toggle-meal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mealId, completed }),
      })

      setDailyMeals((prev) => prev.map((meal) => (meal.id === mealId ? { ...meal, is_completed: completed } : meal)))
    } catch (error) {
      console.error("Error toggling meal completion:", error)
    }
  }

  const generateShoppingList = async () => {
    try {
      const response = await fetch("/api/nutrition/generate-shopping-list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          weekStart: format(currentWeek, "yyyy-MM-dd"),
        }),
      })
      const data = await response.json()
      // Handle shopping list generation result
      console.log("Shopping list generated:", data)
    } catch (error) {
      console.error("Error generating shopping list:", error)
    }
  }

  const getDayCompletionRate = (date: Date) => {
    const dayMeals = getMealsForDay(date)
    if (dayMeals.length === 0) return 0
    const completed = dayMeals.filter((meal) => meal.is_completed).length
    return (completed / dayMeals.length) * 100
  }

  const getDayCalories = (date: Date) => {
    const dayMeals = getMealsForDay(date)
    return dayMeals.reduce((total, meal) => total + (meal.recipe?.total_calories || 0), 0)
  }

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={() => setCurrentWeek((prev) => addDays(prev, -7))}>
            ← Semana anterior
          </Button>
          <h2 className="text-xl font-semibold">
            {format(currentWeek, "dd MMM", { locale: es })} -{" "}
            {format(addDays(currentWeek, 6), "dd MMM yyyy", { locale: es })}
          </h2>
          <Button variant="outline" onClick={() => setCurrentWeek((prev) => addDays(prev, 7))}>
            Siguiente semana →
          </Button>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={generateShoppingList}>
            <ShoppingCart className="w-4 h-4 mr-2" />
            Lista de compras
          </Button>
          <Button variant="outline" onClick={fetchWeeklyMeals}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Actualizar
          </Button>
        </div>
      </div>

      {/* Weekly Calendar Grid */}
      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        {weekDays.map((day, dayIndex) => {
          const dayMeals = getMealsForDay(day)
          const completionRate = getDayCompletionRate(day)
          const totalCalories = getDayCalories(day)
          const isToday = isSameDay(day, new Date())

          return (
            <Card key={dayIndex} className={`${isToday ? "ring-2 ring-purple-500" : ""}`}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{format(day, "EEE", { locale: es })}</p>
                    <p className="text-lg font-bold">{format(day, "d")}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">{Math.round(totalCalories)} kcal</p>
                    <div className="w-12 h-2 bg-gray-200 rounded-full mt-1">
                      <div
                        className="h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-300"
                        style={{ width: `${completionRate}%` }}
                      />
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-2">
                {mealTypes.map((mealType) => {
                  const meal = dayMeals.find((m) => m.meal_type === mealType.key)

                  return (
                    <div key={mealType.key} className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs">{mealType.icon}</span>
                        <span className="text-xs font-medium text-gray-600">{mealType.label}</span>
                      </div>

                      {meal ? (
                        <div
                          className={`p-2 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
                            meal.is_completed ? "bg-green-50 border-green-200" : "bg-white border-gray-200"
                          }`}
                          onClick={() => setSelectedMeal(meal)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium truncate">{meal.recipe?.name}</p>
                              <div className="flex items-center gap-1 mt-1">
                                <Clock className="w-3 h-3 text-gray-400" />
                                <span className="text-xs text-gray-500">
                                  {(meal.recipe?.prep_time_minutes || 0) + (meal.recipe?.cook_time_minutes || 0)}min
                                </span>
                                {meal.recipe?.is_premium && (
                                  <Badge variant="secondary" className="text-xs px-1 py-0">
                                    Premium
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant={meal.is_completed ? "default" : "outline"}
                              className="h-6 w-6 p-0 ml-2"
                              onClick={(e) => {
                                e.stopPropagation()
                                toggleMealCompletion(meal.id, !meal.is_completed)
                              }}
                            >
                              {meal.is_completed ? "✓" : "○"}
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="p-2 rounded-lg border-2 border-dashed border-gray-200 text-center">
                          <p className="text-xs text-gray-400">Sin planificar</p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Meal Detail Modal */}
      {selectedMeal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl">{selectedMeal.recipe?.name}</CardTitle>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge className={mealTypes.find((t) => t.key === selectedMeal.meal_type)?.color}>
                      {mealTypes.find((t) => t.key === selectedMeal.meal_type)?.label}
                    </Badge>
                    <Badge variant="outline">
                      <Clock className="w-3 h-3 mr-1" />
                      {(selectedMeal.recipe?.prep_time_minutes || 0) + (selectedMeal.recipe?.cook_time_minutes || 0)}{" "}
                      min
                    </Badge>
                    <Badge variant="outline">
                      <Users className="w-3 h-3 mr-1" />
                      {selectedMeal.recipe?.servings} porción
                    </Badge>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setSelectedMeal(null)}>
                  ✕
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Nutrition Info */}
              <div className="grid grid-cols-4 gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="text-center">
                  <p className="text-2xl font-bold text-purple-600">
                    {Math.round(selectedMeal.recipe?.total_calories || 0)}
                  </p>
                  <p className="text-xs text-gray-500">Calorías</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">
                    {Math.round(selectedMeal.recipe?.total_protein || 0)}g
                  </p>
                  <p className="text-xs text-gray-500">Proteína</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">
                    {Math.round(selectedMeal.recipe?.total_carbs || 0)}g
                  </p>
                  <p className="text-xs text-gray-500">Carbos</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-orange-600">
                    {Math.round(selectedMeal.recipe?.total_fat || 0)}g
                  </p>
                  <p className="text-xs text-gray-500">Grasas</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  className="flex-1"
                  variant={selectedMeal.is_completed ? "default" : "outline"}
                  onClick={() => {
                    toggleMealCompletion(selectedMeal.id, !selectedMeal.is_completed)
                    setSelectedMeal((prev) => (prev ? { ...prev, is_completed: !prev.is_completed } : null))
                  }}
                >
                  {selectedMeal.is_completed ? "Completado ✓" : "Marcar como completado"}
                </Button>
                <Button variant="outline">
                  <ChefHat className="w-4 h-4 mr-2" />
                  Ver receta
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

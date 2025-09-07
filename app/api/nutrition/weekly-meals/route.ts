import { createServerClient } from "@/lib/supabase/server"
import { format, addDays, parseISO } from "date-fns"

export async function POST(req: Request) {
  const { userId, weekStart } = await req.json()

  const supabase = createServerClient()

  try {
    // Get user's active meal plan
    const { data: activePlan } = await supabase
      .from("user_meal_plans")
      .select("*")
      .eq("user_id", userId)
      .eq("is_active", true)
      .single()

    if (!activePlan) {
      // Generate a new meal plan for the user
      const newPlan = await generateWeeklyMealPlan(supabase, userId, weekStart)
      return Response.json({ meals: newPlan })
    }

    // Get meals for the week
    const weekEnd = format(addDays(parseISO(weekStart), 6), "yyyy-MM-dd")

    const { data: meals } = await supabase
      .from("daily_meals")
      .select(`
        *,
        recipe:recipes(*)
      `)
      .eq("meal_plan_id", activePlan.id)
      .gte("date", weekStart)
      .lte("date", weekEnd)
      .order("date", { ascending: true })

    return Response.json({ meals: meals || [] })
  } catch (error) {
    console.error("Error fetching weekly meals:", error)
    return Response.json({ error: "Failed to fetch meals" }, { status: 500 })
  }
}

async function generateWeeklyMealPlan(supabase: any, userId: string, weekStart: string) {
  // Get user profile for personalization
  const { data: profile } = await supabase.from("user_profiles").select("*").eq("id", userId).single()

  // Create new meal plan
  const { data: newPlan } = await supabase
    .from("user_meal_plans")
    .insert({
      user_id: userId,
      plan_name: `Plan Semanal - ${weekStart}`,
      start_date: weekStart,
      end_date: format(addDays(parseISO(weekStart), 6), "yyyy-MM-dd"),
      target_calories: profile?.daily_calories || 2000,
      target_protein: Math.round(((profile?.daily_calories || 2000) * 0.25) / 4), // 25% protein
      target_carbs: Math.round(((profile?.daily_calories || 2000) * 0.45) / 4), // 45% carbs
      target_fat: Math.round(((profile?.daily_calories || 2000) * 0.3) / 9), // 30% fat
      is_active: true,
    })
    .select()
    .single()

  // Get available recipes based on user preferences
  const recipeQuery = supabase.from("recipes").select("*")

  // Filter by dietary restrictions if any
  if (profile?.dietary_restrictions && profile.dietary_restrictions.length > 0) {
    // This would need more complex logic to filter recipes based on ingredients
    // For now, we'll get all recipes and filter later
  }

  const { data: availableRecipes } = await recipeQuery

  if (!availableRecipes || availableRecipes.length === 0) {
    throw new Error("No recipes available")
  }

  // Generate meals for each day of the week
  const generatedMeals = []
  const mealTypes = ["breakfast", "lunch", "dinner", "snack"]

  for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
    const currentDate = format(addDays(parseISO(weekStart), dayOffset), "yyyy-MM-dd")

    for (const mealType of mealTypes) {
      // Smart recipe selection based on meal type and user preferences
      const suitableRecipes = availableRecipes.filter(
        (recipe) => recipe.meal_type === mealType || (mealType === "snack" && recipe.total_calories < 200),
      )

      if (suitableRecipes.length > 0) {
        // Select a random recipe (in production, this would be more intelligent)
        const selectedRecipe = suitableRecipes[Math.floor(Math.random() * suitableRecipes.length)]

        const { data: dailyMeal } = await supabase
          .from("daily_meals")
          .insert({
            meal_plan_id: newPlan.id,
            date: currentDate,
            meal_type: mealType,
            recipe_id: selectedRecipe.id,
            is_completed: false,
          })
          .select(`
            *,
            recipe:recipes(*)
          `)
          .single()

        if (dailyMeal) {
          generatedMeals.push(dailyMeal)
        }
      }
    }
  }

  return generatedMeals
}

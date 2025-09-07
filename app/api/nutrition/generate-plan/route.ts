import { type NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@/lib/supabase/server"
import { cookies } from "next/headers"

export async function POST(request: NextRequest) {
  try {
    const { userId, personalData } = await request.json()

    const cookieStore = cookies()
    const supabase = createServerClient(cookieStore)

    // Generate personalized meal plan based on user data
    const mealPlan = generatePersonalizedPlan(personalData)

    // Save the generated plan
    const { error } = await supabase.from("user_meal_plans").upsert({
      user_id: userId,
      plan_data: mealPlan,
      created_at: new Date().toISOString(),
      is_active: true,
    })

    if (error) throw error

    return NextResponse.json({ success: true, plan: mealPlan })
  } catch (error) {
    console.error("Error generating plan:", error)
    return NextResponse.json({ error: "Failed to generate plan" }, { status: 500 })
  }
}

function generatePersonalizedPlan(data: any) {
  // Advanced meal plan generation based on user preferences
  const basePlan = {
    breakfast: [],
    lunch: [],
    dinner: [],
    snacks: [],
  }

  // Customize based on dietary restrictions
  if (data.dietary_restrictions.includes("Vegetariano")) {
    basePlan.breakfast.push("Avena con frutas y nueces")
    basePlan.lunch.push("Ensalada de quinoa con vegetales")
    basePlan.dinner.push("Pasta integral con verduras")
  }

  // Adjust for fitness goals
  if (data.fitness_goal === "muscle_gain") {
    basePlan.snacks.push("Batido de proteína")
    basePlan.breakfast.push("Huevos revueltos con espinacas")
  }

  // Consider cooking skill and time
  if (data.cooking_skill === "beginner" || data.meal_prep_time < 30) {
    basePlan.breakfast.push("Yogurt con granola")
    basePlan.lunch.push("Sandwich integral")
  }

  return basePlan
}

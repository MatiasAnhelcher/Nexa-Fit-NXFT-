import { google } from "@ai-sdk/google"
import { generateText } from "ai"
import { createServerClient } from "@/lib/supabase/server"

export async function POST(req: Request) {
  const { userId } = await req.json()

  const supabase = createServerClient()

  // Get comprehensive user data for proactive suggestions
  const { data: profile } = await supabase.from("user_profiles").select("*").eq("id", userId).single()

  const { data: todayProgress } = await supabase
    .from("daily_progress")
    .select("*")
    .eq("user_id", userId)
    .eq("date", new Date().toISOString().split("T")[0])
    .single()

  const { data: weekProgress } = await supabase
    .from("daily_progress")
    .select("*")
    .eq("user_id", userId)
    .gte("date", new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0])
    .order("date", { ascending: false })

  const currentHour = new Date().getHours()
  const completedMeals = todayProgress
    ? [
        todayProgress.breakfast_completed,
        todayProgress.lunch_completed,
        todayProgress.dinner_completed,
        todayProgress.snacks_completed,
      ].filter(Boolean).length
    : 0

  const weeklyCompletion = weekProgress?.length
    ? weekProgress.reduce((acc, day) => {
        const dayCompletion = [
          day.breakfast_completed,
          day.lunch_completed,
          day.dinner_completed,
          day.snacks_completed,
        ].filter(Boolean).length
        return acc + dayCompletion / 4
      }, 0) / weekProgress.length
    : 0

  const contextPrompt = `
Genera una sugerencia proactiva y personalizada para el usuario basándote en:

PERFIL:
- Objetivo: ${profile?.goal}
- Nivel de actividad: ${profile?.activity_level}
- Restricciones: ${profile?.dietary_restrictions || "Ninguna"}

PROGRESO HOY:
- Comidas completadas: ${completedMeals}/4
- Hora actual: ${currentHour}:00

PROGRESO SEMANAL:
- Promedio de completación: ${(weeklyCompletion * 100).toFixed(1)}%
- Días registrados: ${weekProgress?.length || 0}/7

CONTEXTO TEMPORAL:
${
  currentHour < 9
    ? "Es temprano en la mañana"
    : currentHour < 12
      ? "Es media mañana"
      : currentHour < 15
        ? "Es hora del almuerzo"
        : currentHour < 18
          ? "Es tarde"
          : currentHour < 21
            ? "Es hora de la cena"
            : "Es noche"
}

Genera UNA sugerencia específica, motivadora y accionable (máximo 80 palabras). 
Puede ser sobre:
- Preparación de la próxima comida
- Motivación basada en el progreso
- Recordatorio amigable
- Tip nutricional relevante
- Celebración de logros

Responde solo con la sugerencia, sin explicaciones adicionales.`

  const result = await generateText({
    model: google("gemini-1.5-pro-latest"),
    prompt: contextPrompt,
    maxTokens: 150,
    temperature: 0.8,
  })

  return Response.json({ suggestion: result.text })
}

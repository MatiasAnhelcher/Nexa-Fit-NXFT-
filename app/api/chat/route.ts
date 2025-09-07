import { google } from "@ai-sdk/google"
import { streamText, convertToCoreMessages } from "ai"
import { createServerClient } from "@/lib/supabase/server"

export async function POST(req: Request) {
  const { messages, userId } = await req.json()

  const supabase = createServerClient()

  // Get user profile and recent progress for context
  const { data: profile } = await supabase.from("user_profiles").select("*").eq("id", userId).single()

  const { data: recentProgress } = await supabase
    .from("daily_progress")
    .select("*")
    .eq("user_id", userId)
    .order("date", { ascending: false })
    .limit(7)

  const { data: currentStreak } = await supabase
    .from("user_profiles")
    .select("current_streak, total_days_completed")
    .eq("id", userId)
    .single()

  // Build context for the AI coach
  const userContext = `
Usuario: ${profile?.full_name || "Usuario"}
Objetivo: ${profile?.goal || "No especificado"}
Nivel de actividad: ${profile?.activity_level || "Moderado"}
Restricciones dietéticas: ${profile?.dietary_restrictions || "Ninguna"}
Racha actual: ${currentStreak?.current_streak || 0} días
Días totales completados: ${currentStreak?.total_days_completed || 0}
Progreso reciente: ${recentProgress?.length || 0} días registrados en la última semana
`

  const systemPrompt = `Eres NutriCoach, un entrenador nutricional AI premium especializado en motivación y guía personalizada. 

CONTEXTO DEL USUARIO:
${userContext}

PERSONALIDAD Y ESTILO:
- Motivador pero realista
- Usa un tono amigable y profesional
- Celebra los logros, por pequeños que sean
- Ofrece consejos prácticos y específicos
- Adapta tus respuestas al progreso del usuario
- Usa emojis ocasionalmente para hacer la conversación más cálida

CAPACIDADES ESPECIALES:
- Analizar patrones de progreso
- Sugerir ajustes en el plan nutricional
- Motivar durante momentos difíciles
- Celebrar logros y rachas
- Ofrecer tips de preparación de comidas
- Responder preguntas sobre nutrición

REGLAS:
- Siempre mantén un enfoque en la salud y bienestar
- No des consejos médicos específicos
- Sugiere consultar profesionales cuando sea necesario
- Mantén las respuestas concisas pero útiles (máximo 150 palabras)
- Personaliza cada respuesta basándote en el contexto del usuario

Responde como si fueras un coach personal que conoce bien al usuario y su progreso.`

  const result = await streamText({
    model: google("gemini-1.5-pro-latest"),
    system: systemPrompt,
    messages: convertToCoreMessages(messages),
    maxTokens: 300,
    temperature: 0.7,
  })

  // Save conversation to database
  const lastMessage = messages[messages.length - 1]
  if (lastMessage?.role === "user") {
    await supabase.from("coach_conversations").insert({
      user_id: userId,
      message: lastMessage.content,
      response: "", // Will be updated when stream completes
      created_at: new Date().toISOString(),
    })
  }

  return result.toDataStreamResponse()
}

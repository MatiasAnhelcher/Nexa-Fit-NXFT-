"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { RefreshCw, BookOpen, Heart } from "lucide-react"
import { useState } from "react"

interface WisdomReflection {
  category: "morning" | "midday" | "evening"
  title: string
  reflection: string
  action: string
  philosophy: string
}

export function DailyReflection() {
  const [currentReflection, setCurrentReflection] = useState<WisdomReflection>({
    category: "morning",
    title: "Intención Matutina",
    reflection: "Cada mañana nacemos de nuevo. Lo que hacemos hoy es lo que más importa.",
    action: "Define tu intención para hoy: ¿Qué versión de ti mismo elegirás ser?",
    philosophy: "Budismo + Estoicismo",
  })

  const reflections: WisdomReflection[] = [
    {
      category: "morning",
      title: "Despertar con Propósito",
      reflection:
        "El guerrero y el comerciante pueden usar la misma espada, pero sus intenciones determinan el resultado.",
      action: "Antes de tu primera comida, pregúntate: ¿Esta elección me acerca o me aleja de quien quiero ser?",
      philosophy: "Bushido Japonés",
    },
    {
      category: "midday",
      title: "Momento de Recalibración",
      reflection:
        "En el medio del camino de la vida, me encontré en una selva oscura. Pero cada paso consciente me devuelve a la luz.",
      action: "Pausa. Respira. Evalúa tu progreso sin juicio. Ajusta tu rumbo con compasión hacia ti mismo.",
      philosophy: "Dante + Mindfulness",
    },
    {
      category: "evening",
      title: "Reflexión Nocturna",
      reflection: "El día ha terminado. Como un artesano que examina su obra, observa tu día con ojos de aprendiz.",
      action: "¿Qué aprendiste hoy sobre ti mismo? ¿Cómo puedes honrar esa sabiduría mañana?",
      philosophy: "Filosofía Contemplativa",
    },
  ]

  const getTimeBasedReflection = () => {
    const hour = new Date().getHours()
    if (hour < 12) return reflections.find((r) => r.category === "morning")
    if (hour < 18) return reflections.find((r) => r.category === "midday")
    return reflections.find((r) => r.category === "evening")
  }

  return (
    <Card className="bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 border-primary/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Reflexión Diaria</CardTitle>
          </div>
          <Badge variant="outline" className="text-xs">
            <BookOpen className="h-3 w-3 mr-1" />
            {currentReflection.philosophy}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="font-semibold text-primary mb-2">{currentReflection.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed italic">"{currentReflection.reflection}"</p>
        </div>

        <div className="p-3 rounded-lg bg-background/50 border">
          <p className="text-sm">
            <strong>Práctica:</strong> {currentReflection.action}
          </p>
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="w-full"
          onClick={() => setCurrentReflection(getTimeBasedReflection() || currentReflection)}
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Nueva Reflexión
        </Button>
      </CardContent>
    </Card>
  )
}

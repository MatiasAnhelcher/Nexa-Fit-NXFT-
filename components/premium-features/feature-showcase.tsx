"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Crown, TrendingUp, Users, MessageCircle, Calendar, Target, Award } from "lucide-react"

const premiumFeatures = [
  {
    icon: MessageCircle,
    title: "Coach AI con Gemini",
    description: "Asistente inteligente que analiza tu progreso y ofrece consejos personalizados",
    highlight: "Análisis contextual avanzado",
  },
  {
    icon: TrendingUp,
    title: "Analytics Avanzado",
    description: "Dashboard completo con predicciones, tendencias y reportes exportables",
    highlight: "Predicciones de IA",
  },
  {
    icon: Users,
    title: "Comunidad Premium",
    description: "Conecta con otros usuarios, participa en desafíos y compite en rankings",
    highlight: "Desafíos exclusivos",
  },
  {
    icon: Calendar,
    title: "Planes Personalizados",
    description: "Planes nutricionales generados por IA basados en tus objetivos específicos",
    highlight: "Adaptación automática",
  },
  {
    icon: Target,
    title: "Seguimiento Avanzado",
    description: "Métricas detalladas, análisis de patrones y seguimiento de macronutrientes",
    highlight: "Análisis de patrones",
  },
  {
    icon: Award,
    title: "Gamificación Premium",
    description: "Sistema de logros avanzado, niveles de usuario y recompensas exclusivas",
    highlight: "50+ logros únicos",
  },
]

export function FeatureShowcase() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold flex items-center justify-center gap-2">
          <Crown className="h-8 w-8 text-accent" />
          Características Premium
        </h2>
        <p className="text-muted-foreground">Desbloquea todo el potencial de NexaFit con funciones avanzadas</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {premiumFeatures.map((feature, index) => (
          <Card key={index} className="relative overflow-hidden">
            <CardHeader>
              <div className="flex items-center gap-2">
                <feature.icon className="h-6 w-6 text-accent" />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </div>
              <Badge variant="secondary" className="w-fit bg-accent/10 text-accent">
                {feature.highlight}
              </Badge>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-sm">{feature.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button size="lg" className="bg-accent hover:bg-accent/90">
          <Crown className="h-5 w-5 mr-2" />
          Activar Premium
        </Button>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, ArrowRight, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

const TOTAL_STEPS = 6

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const supabase = createClient()

  // Form data
  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    height_cm: "",
    weight_kg: "",
    activity_level: "",
    fitness_goal: "",
    dietary_restrictions: [] as string[],
    allergies: [] as string[],
    coach_personality: "supportive",
  })

  const updateFormData = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleArrayToggle = (field: "dietary_restrictions" | "allergies", value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(value) ? prev[field].filter((item) => item !== value) : [...prev[field], value],
    }))
  }

  const nextStep = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep((prev) => prev + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const completeOnboarding = async () => {
    setLoading(true)
    setError("")

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error("No user found")

      const { error } = await supabase
        .from("profiles")
        .update({
          ...formData,
          onboarding_completed: true,
          onboarding_step: TOTAL_STEPS,
          subscription_tier: "premium", // 7-day trial
          subscription_status: "active",
          subscription_end_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        })
        .eq("id", user.id)

      if (error) throw error

      // Create initial nutrition plan based on goals
      await createInitialNutritionPlan(user.id)

      router.push("/dashboard")
    } catch (error: any) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const createInitialNutritionPlan = async (userId: string) => {
    // Calculate calories based on user data
    const bmr = calculateBMR()
    const dailyCalories = Math.round(bmr * getActivityMultiplier())

    const { error } = await supabase.from("nutrition_plans").insert({
      user_id: userId,
      name: `Plan Personalizado - ${getFitnessGoalName()}`,
      description: "Plan creado automáticamente basado en tus objetivos y preferencias",
      calories_per_day: dailyCalories,
      protein_grams: Math.round((dailyCalories * 0.25) / 4),
      carbs_grams: Math.round((dailyCalories * 0.45) / 4),
      fat_grams: Math.round((dailyCalories * 0.3) / 9),
      is_active: true,
      created_by: "ai",
    })

    if (error) console.error("Error creating nutrition plan:", error)
  }

  const calculateBMR = () => {
    const weight = Number.parseFloat(formData.weight_kg)
    const height = Number.parseFloat(formData.height_cm)
    const age = Number.parseInt(formData.age)

    if (formData.gender === "male") {
      return 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age
    } else {
      return 447.593 + 9.247 * weight + 3.098 * height - 4.33 * age
    }
  }

  const getActivityMultiplier = () => {
    const multipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9,
    }
    return multipliers[formData.activity_level as keyof typeof multipliers] || 1.2
  }

  const getFitnessGoalName = () => {
    const goals = {
      lose_weight: "Pérdida de Peso",
      maintain_weight: "Mantenimiento",
      gain_weight: "Ganancia de Peso",
      build_muscle: "Ganancia Muscular",
      improve_health: "Salud General",
    }
    return goals[formData.fitness_goal as keyof typeof goals] || "Personalizado"
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">¡Hola! Soy tu Coach NexaFit 🤖</h2>
              <p className="text-muted-foreground">
                Vamos a crear un plan nutricional perfecto para ti. Solo necesito conocerte un poco mejor.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Edad</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="25"
                  value={formData.age}
                  onChange={(e) => updateFormData("age", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Género</Label>
                <RadioGroup value={formData.gender} onValueChange={(value) => updateFormData("gender", value)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" />
                    <Label htmlFor="male">Masculino</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" />
                    <Label htmlFor="female">Femenino</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="other" id="other" />
                    <Label htmlFor="other">Otro</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Datos Físicos 📏</h2>
              <p className="text-muted-foreground">
                Necesito estos datos para calcular tus necesidades calóricas exactas.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="height">Altura (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  placeholder="170"
                  value={formData.height_cm}
                  onChange={(e) => updateFormData("height_cm", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight">Peso (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  placeholder="70.5"
                  value={formData.weight_kg}
                  onChange={(e) => updateFormData("weight_kg", e.target.value)}
                />
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Nivel de Actividad 🏃‍♂️</h2>
              <p className="text-muted-foreground">¿Qué tan activo eres en tu día a día?</p>
            </div>

            <RadioGroup
              value={formData.activity_level}
              onValueChange={(value) => updateFormData("activity_level", value)}
              className="space-y-3"
            >
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="sedentary" id="sedentary" />
                <div>
                  <Label htmlFor="sedentary" className="font-medium">
                    Sedentario
                  </Label>
                  <p className="text-sm text-muted-foreground">Poco o nada de ejercicio</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="light" id="light" />
                <div>
                  <Label htmlFor="light" className="font-medium">
                    Ligero
                  </Label>
                  <p className="text-sm text-muted-foreground">Ejercicio ligero 1-3 días/semana</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="moderate" id="moderate" />
                <div>
                  <Label htmlFor="moderate" className="font-medium">
                    Moderado
                  </Label>
                  <p className="text-sm text-muted-foreground">Ejercicio moderado 3-5 días/semana</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="active" id="active" />
                <div>
                  <Label htmlFor="active" className="font-medium">
                    Activo
                  </Label>
                  <p className="text-sm text-muted-foreground">Ejercicio intenso 6-7 días/semana</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="very_active" id="very_active" />
                <div>
                  <Label htmlFor="very_active" className="font-medium">
                    Muy Activo
                  </Label>
                  <p className="text-sm text-muted-foreground">Ejercicio muy intenso, trabajo físico</p>
                </div>
              </div>
            </RadioGroup>
          </div>
        )

      case 4:
        return (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Tu Objetivo 🎯</h2>
              <p className="text-muted-foreground">¿Cuál es tu principal objetivo de salud?</p>
            </div>

            <RadioGroup
              value={formData.fitness_goal}
              onValueChange={(value) => updateFormData("fitness_goal", value)}
              className="space-y-3"
            >
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="lose_weight" id="lose_weight" />
                <div>
                  <Label htmlFor="lose_weight" className="font-medium">
                    Perder Peso
                  </Label>
                  <p className="text-sm text-muted-foreground">Reducir grasa corporal de forma saludable</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="maintain_weight" id="maintain_weight" />
                <div>
                  <Label htmlFor="maintain_weight" className="font-medium">
                    Mantener Peso
                  </Label>
                  <p className="text-sm text-muted-foreground">Mantener mi peso actual</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="gain_weight" id="gain_weight" />
                <div>
                  <Label htmlFor="gain_weight" className="font-medium">
                    Ganar Peso
                  </Label>
                  <p className="text-sm text-muted-foreground">Aumentar peso de forma saludable</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="build_muscle" id="build_muscle" />
                <div>
                  <Label htmlFor="build_muscle" className="font-medium">
                    Ganar Músculo
                  </Label>
                  <p className="text-sm text-muted-foreground">Aumentar masa muscular</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="improve_health" id="improve_health" />
                <div>
                  <Label htmlFor="improve_health" className="font-medium">
                    Mejorar Salud
                  </Label>
                  <p className="text-sm text-muted-foreground">Adoptar hábitos más saludables</p>
                </div>
              </div>
            </RadioGroup>
          </div>
        )

      case 5:
        return (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Preferencias Alimentarias 🥗</h2>
              <p className="text-muted-foreground">Selecciona todas las que apliquen para personalizar tu plan</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-base font-medium">Restricciones Dietéticas</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {["vegetarian", "vegan", "gluten_free", "dairy_free", "keto", "paleo"].map((restriction) => (
                    <div key={restriction} className="flex items-center space-x-2">
                      <Checkbox
                        id={restriction}
                        checked={formData.dietary_restrictions.includes(restriction)}
                        onCheckedChange={() => handleArrayToggle("dietary_restrictions", restriction)}
                      />
                      <Label htmlFor={restriction} className="text-sm capitalize">
                        {restriction.replace("_", " ")}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-base font-medium">Alergias Comunes</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {["nuts", "shellfish", "eggs", "soy", "fish", "lactose"].map((allergy) => (
                    <div key={allergy} className="flex items-center space-x-2">
                      <Checkbox
                        id={allergy}
                        checked={formData.allergies.includes(allergy)}
                        onCheckedChange={() => handleArrayToggle("allergies", allergy)}
                      />
                      <Label htmlFor={allergy} className="text-sm capitalize">
                        {allergy}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case 6:
        return (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Personalidad del Coach 🤖</h2>
              <p className="text-muted-foreground">¿Cómo te gustaría que sea tu coach personal?</p>
            </div>

            <RadioGroup
              value={formData.coach_personality}
              onValueChange={(value) => updateFormData("coach_personality", value)}
              className="space-y-3"
            >
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="supportive" id="supportive" />
                <div>
                  <Label htmlFor="supportive" className="font-medium">
                    Comprensivo
                  </Label>
                  <p className="text-sm text-muted-foreground">Empático y alentador</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="motivational" id="motivational" />
                <div>
                  <Label htmlFor="motivational" className="font-medium">
                    Motivacional
                  </Label>
                  <p className="text-sm text-muted-foreground">Energético y entusiasta</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="strict" id="strict" />
                <div>
                  <Label htmlFor="strict" className="font-medium">
                    Estricto
                  </Label>
                  <p className="text-sm text-muted-foreground">Directo y disciplinado</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="friendly" id="friendly" />
                <div>
                  <Label htmlFor="friendly" className="font-medium">
                    Amigable
                  </Label>
                  <p className="text-sm text-muted-foreground">Casual y relajado</p>
                </div>
              </div>
            </RadioGroup>

            <div className="bg-primary/10 p-4 rounded-lg mt-6">
              <h3 className="font-semibold mb-2">🎉 ¡Tu prueba premium está lista!</h3>
              <p className="text-sm text-muted-foreground">
                Tendrás acceso completo a todas las funciones premium por 7 días. Después puedes continuar con el plan
                que mejor se adapte a ti.
              </p>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.age && formData.gender
      case 2:
        return formData.height_cm && formData.weight_kg
      case 3:
        return formData.activity_level
      case 4:
        return formData.fitness_goal
      case 5:
        return true // Optional step
      case 6:
        return formData.coach_personality
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <CardTitle className="text-xl">Configuración Inicial</CardTitle>
            <span className="text-sm text-muted-foreground">
              {currentStep} de {TOTAL_STEPS}
            </span>
          </div>
          <Progress value={(currentStep / TOTAL_STEPS) * 100} className="w-full" />
        </CardHeader>

        <CardContent className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {renderStep()}

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={prevStep} disabled={currentStep === 1}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Anterior
            </Button>

            {currentStep === TOTAL_STEPS ? (
              <Button onClick={completeOnboarding} disabled={!canProceed() || loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Finalizando...
                  </>
                ) : (
                  "Comenzar mi Transformación"
                )}
              </Button>
            ) : (
              <Button onClick={nextStep} disabled={!canProceed()}>
                Siguiente
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { createBrowserClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { toast } from "@/hooks/use-toast"
import { User, Target, AlertCircle, Utensils } from "lucide-react"

interface PersonalData {
  age: number
  gender: string
  height: number
  weight: number
  activity_level: string
  fitness_goal: string
  dietary_restrictions: string[]
  allergies: string[]
  preferred_meal_times: string[]
  water_intake_goal: number
  sleep_hours: number
  stress_level: number
  medical_conditions: string[]
  supplements: string[]
  cooking_skill: string
  meal_prep_time: number
  budget_preference: string
  favorite_cuisines: string[]
  disliked_foods: string[]
  eating_schedule: string
}

const dietaryOptions = [
  "Vegetariano",
  "Vegano",
  "Sin Gluten",
  "Sin Lactosa",
  "Keto",
  "Paleo",
  "Mediterránea",
  "Baja en Sodio",
  "Diabética",
  "Sin Azúcar",
]

const allergyOptions = [
  "Nueces",
  "Maní",
  "Mariscos",
  "Pescado",
  "Huevos",
  "Lácteos",
  "Soja",
  "Trigo",
  "Sésamo",
  "Sulfitos",
]

const cuisineOptions = [
  "Mexicana",
  "Italiana",
  "Asiática",
  "Mediterránea",
  "Americana",
  "India",
  "Japonesa",
  "Tailandesa",
  "Francesa",
  "Española",
]

export default function PersonalDataForm() {
  const [formData, setFormData] = useState<PersonalData>({
    age: 25,
    gender: "",
    height: 170,
    weight: 70,
    activity_level: "",
    fitness_goal: "",
    dietary_restrictions: [],
    allergies: [],
    preferred_meal_times: [],
    water_intake_goal: 8,
    sleep_hours: 8,
    stress_level: 3,
    medical_conditions: [],
    supplements: [],
    cooking_skill: "",
    meal_prep_time: 30,
    budget_preference: "",
    favorite_cuisines: [],
    disliked_foods: [],
    eating_schedule: "",
  })

  const [loading, setLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const supabase = createBrowserClient()
  const router = useRouter()

  const handleArrayToggle = (field: keyof PersonalData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: (prev[field] as string[]).includes(value)
        ? (prev[field] as string[]).filter((item) => item !== value)
        : [...(prev[field] as string[]), value],
    }))
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error("Usuario no autenticado")

      // Calculate BMI and other metrics
      const bmi = formData.weight / Math.pow(formData.height / 100, 2)
      const bmr =
        formData.gender === "male"
          ? 88.362 + 13.397 * formData.weight + 4.799 * formData.height - 5.677 * formData.age
          : 447.593 + 9.247 * formData.weight + 3.098 * formData.height - 4.33 * formData.age

      const activityMultipliers = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        very_active: 1.9,
      }

      const dailyCalories = Math.round(
        bmr * (activityMultipliers[formData.activity_level as keyof typeof activityMultipliers] || 1.2),
      )

      // Update user profile with comprehensive data
      const { error } = await supabase
        .from("user_profiles")
        .update({
          ...formData,
          bmi,
          bmr,
          daily_calories: dailyCalories,
          profile_completed: true,
          updated_at: new Date().toISOString(),
        })
        .eq("user_id", user.id)

      if (error) throw error

      // Generate personalized nutrition plan
      await fetch("/api/nutrition/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, personalData: formData }),
      })

      toast({
        title: "Perfil actualizado",
        description: "Tus datos han sido guardados y tu plan personalizado está listo.",
      })

      router.push("/dashboard")
    } catch (error) {
      console.error("Error:", error)
      toast({
        title: "Error",
        description: "No se pudo guardar tu información. Intenta de nuevo.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Información Básica
              </CardTitle>
              <CardDescription>Cuéntanos sobre ti para crear tu plan personalizado</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="age">Edad</Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData((prev) => ({ ...prev, age: Number.parseInt(e.target.value) }))}
                  />
                </div>
                <div>
                  <Label htmlFor="gender">Género</Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, gender: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Masculino</SelectItem>
                      <SelectItem value="female">Femenino</SelectItem>
                      <SelectItem value="other">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="height">Altura (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    value={formData.height}
                    onChange={(e) => setFormData((prev) => ({ ...prev, height: Number.parseInt(e.target.value) }))}
                  />
                </div>
                <div>
                  <Label htmlFor="weight">Peso (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    value={formData.weight}
                    onChange={(e) => setFormData((prev) => ({ ...prev, weight: Number.parseInt(e.target.value) }))}
                  />
                </div>
              </div>

              <div>
                <Label>Nivel de Actividad</Label>
                <Select
                  value={formData.activity_level}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, activity_level: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona tu nivel de actividad" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedentary">Sedentario (poco o nada de ejercicio)</SelectItem>
                    <SelectItem value="light">Ligero (ejercicio ligero 1-3 días/semana)</SelectItem>
                    <SelectItem value="moderate">Moderado (ejercicio moderado 3-5 días/semana)</SelectItem>
                    <SelectItem value="active">Activo (ejercicio intenso 6-7 días/semana)</SelectItem>
                    <SelectItem value="very_active">Muy activo (ejercicio muy intenso, trabajo físico)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        )

      case 2:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Objetivos y Metas
              </CardTitle>
              <CardDescription>Define tus objetivos para personalizar tu experiencia</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Objetivo Principal</Label>
                <Select
                  value={formData.fitness_goal}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, fitness_goal: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="¿Cuál es tu objetivo principal?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="weight_loss">Perder peso</SelectItem>
                    <SelectItem value="weight_gain">Ganar peso</SelectItem>
                    <SelectItem value="muscle_gain">Ganar músculo</SelectItem>
                    <SelectItem value="maintenance">Mantener peso actual</SelectItem>
                    <SelectItem value="health">Mejorar salud general</SelectItem>
                    <SelectItem value="performance">Mejorar rendimiento deportivo</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Meta de Consumo de Agua (vasos por día)</Label>
                <div className="px-3">
                  <Slider
                    value={[formData.water_intake_goal]}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, water_intake_goal: value[0] }))}
                    max={15}
                    min={4}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground mt-1">
                    <span>4 vasos</span>
                    <span className="font-medium">{formData.water_intake_goal} vasos</span>
                    <span>15 vasos</span>
                  </div>
                </div>
              </div>

              <div>
                <Label>Horas de Sueño por Noche</Label>
                <div className="px-3">
                  <Slider
                    value={[formData.sleep_hours]}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, sleep_hours: value[0] }))}
                    max={12}
                    min={4}
                    step={0.5}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground mt-1">
                    <span>4h</span>
                    <span className="font-medium">{formData.sleep_hours}h</span>
                    <span>12h</span>
                  </div>
                </div>
              </div>

              <div>
                <Label>Nivel de Estrés (1-5)</Label>
                <div className="px-3">
                  <Slider
                    value={[formData.stress_level]}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, stress_level: value[0] }))}
                    max={5}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground mt-1">
                    <span>Bajo</span>
                    <span className="font-medium">Nivel {formData.stress_level}</span>
                    <span>Alto</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )

      case 3:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Restricciones y Alergias
              </CardTitle>
              <CardDescription>Información importante para tu seguridad y preferencias</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Restricciones Dietéticas</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {dietaryOptions.map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <Checkbox
                        id={`dietary-${option}`}
                        checked={formData.dietary_restrictions.includes(option)}
                        onCheckedChange={() => handleArrayToggle("dietary_restrictions", option)}
                      />
                      <Label htmlFor={`dietary-${option}`} className="text-sm">
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Alergias Alimentarias</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {allergyOptions.map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <Checkbox
                        id={`allergy-${option}`}
                        checked={formData.allergies.includes(option)}
                        onCheckedChange={() => handleArrayToggle("allergies", option)}
                      />
                      <Label htmlFor={`allergy-${option}`} className="text-sm">
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="medical">Condiciones Médicas (opcional)</Label>
                <Textarea
                  id="medical"
                  placeholder="Diabetes, hipertensión, etc."
                  value={formData.medical_conditions.join(", ")}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      medical_conditions: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    }))
                  }
                />
              </div>

              <div>
                <Label htmlFor="supplements">Suplementos que Tomas (opcional)</Label>
                <Textarea
                  id="supplements"
                  placeholder="Vitamina D, Omega 3, etc."
                  value={formData.supplements.join(", ")}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      supplements: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    }))
                  }
                />
              </div>
            </CardContent>
          </Card>
        )

      case 4:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Utensils className="h-5 w-5" />
                Preferencias Culinarias
              </CardTitle>
              <CardDescription>Personaliza tu experiencia gastronómica</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Cocinas Favoritas</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {cuisineOptions.map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <Checkbox
                        id={`cuisine-${option}`}
                        checked={formData.favorite_cuisines.includes(option)}
                        onCheckedChange={() => handleArrayToggle("favorite_cuisines", option)}
                      />
                      <Label htmlFor={`cuisine-${option}`} className="text-sm">
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Nivel de Habilidad Culinaria</Label>
                <Select
                  value={formData.cooking_skill}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, cooking_skill: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="¿Qué tan bien cocinas?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Principiante</SelectItem>
                    <SelectItem value="intermediate">Intermedio</SelectItem>
                    <SelectItem value="advanced">Avanzado</SelectItem>
                    <SelectItem value="expert">Experto</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Tiempo Disponible para Cocinar (minutos)</Label>
                <div className="px-3">
                  <Slider
                    value={[formData.meal_prep_time]}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, meal_prep_time: value[0] }))}
                    max={120}
                    min={10}
                    step={5}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground mt-1">
                    <span>10 min</span>
                    <span className="font-medium">{formData.meal_prep_time} min</span>
                    <span>120 min</span>
                  </div>
                </div>
              </div>

              <div>
                <Label>Presupuesto para Alimentación</Label>
                <Select
                  value={formData.budget_preference}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, budget_preference: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona tu rango de presupuesto" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Económico</SelectItem>
                    <SelectItem value="medium">Moderado</SelectItem>
                    <SelectItem value="high">Premium</SelectItem>
                    <SelectItem value="unlimited">Sin límite</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="disliked">Alimentos que No Te Gustan (opcional)</Label>
                <Textarea
                  id="disliked"
                  placeholder="Brócoli, pescado, etc."
                  value={formData.disliked_foods.join(", ")}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      disliked_foods: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    }))
                  }
                />
              </div>
            </CardContent>
          </Card>
        )

      default:
        return null
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Personaliza Tu Experiencia</h1>
        <p className="text-muted-foreground">Completa tu perfil para recibir recomendaciones personalizadas</p>
        <div className="flex justify-center space-x-2">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className={`w-3 h-3 rounded-full ${step <= currentStep ? "bg-primary" : "bg-muted"}`} />
          ))}
        </div>
      </div>

      {renderStep()}

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
          disabled={currentStep === 1}
        >
          Anterior
        </Button>

        {currentStep < 4 ? (
          <Button onClick={() => setCurrentStep((prev) => prev + 1)}>Siguiente</Button>
        ) : (
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Guardando..." : "Completar Perfil"}
          </Button>
        )}
      </div>
    </div>
  )
}

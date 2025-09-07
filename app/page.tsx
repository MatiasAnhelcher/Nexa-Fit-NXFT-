"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import {
  Home,
  Calendar,
  TrendingUp,
  MessageCircle,
  Target,
  Zap,
  Award,
  Bell,
  Settings,
  Users,
  Crown,
  Plus,
  Check,
  Share2,
  Download,
  Smartphone,
  Wifi,
  Watch,
  Moon,
  Brain,
  MapPin,
  WifiOff,
  Battery,
  Activity,
} from "lucide-react"
import { useRouter } from "next/navigation"

interface IoTDevice {
  id: string
  name: string
  type: "smartwatch" | "scale" | "sleep_tracker" | "heart_monitor"
  connected: boolean
  battery?: number
  lastSync: string
  data?: any
}

interface SleepData {
  bedtime: string
  wakeTime: string
  deepSleep: number
  remSleep: number
  lightSleep: number
  sleepScore: number
  restingHeartRate: number
}

interface EnergyPrediction {
  currentLevel: number
  predictedLevels: { time: string; energy: number }[]
  recommendations: string[]
}

interface UserData {
  name: string
  email: string
  age: number
  weight: number
  height: number
  goal: string
  activityLevel: string
  dailyCalories: number
  preferences: string[]
  restrictions: string[]
}

interface MealData {
  id: string
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  completed: boolean
  time: string
}

interface ProgressData {
  date: string
  weight: number
  adherence: number
  calories: number
  water: number
}

interface PhilosophicalWisdom {
  category: "stoic" | "kaizen" | "ikigai" | "wabi-sabi" | "discipline"
  quote: string
  author: string
  application: string
  context: string
}

interface LifeActivity {
  id: string
  title: string
  category: "sleep" | "work" | "study" | "exercise" | "meals" | "leisure" | "personal" | "social"
  startTime: string
  endTime: string
  completed: boolean
  priority: "low" | "medium" | "high"
  notes?: string
}

interface DailySchedule {
  date: string
  activities: LifeActivity[]
  sleepQuality: number
  energyLevel: number
  productivityScore: number
}

export default function NexaFitApp() {
  const [activeTab, setActiveTab] = useState("home")

  const [iotDevices, setIoTDevices] = useState<IoTDevice[]>([
    {
      id: "1",
      name: "Apple Watch Series 9",
      type: "smartwatch",
      connected: true,
      battery: 78,
      lastSync: "Hace 2 min",
      data: { heartRate: 72, steps: 8420, calories: 340 },
    },
    {
      id: "2",
      name: "Withings Body+",
      type: "scale",
      connected: true,
      battery: 85,
      lastSync: "Hace 1 hora",
      data: { weight: 75.2, bodyFat: 18.5, muscle: 65.2 },
    },
    {
      id: "3",
      name: "Oura Ring Gen3",
      type: "sleep_tracker",
      connected: true,
      battery: 45,
      lastSync: "Hace 30 min",
      data: { sleepScore: 87, readiness: 82, hrv: 45 },
    },
  ])

  const [sleepData, setSleepData] = useState<SleepData>({
    bedtime: "23:15",
    wakeTime: "06:45",
    deepSleep: 1.8,
    remSleep: 1.2,
    lightSleep: 4.5,
    sleepScore: 87,
    restingHeartRate: 58,
  })

  const [energyPrediction, setEnergyPrediction] = useState<EnergyPrediction>({
    currentLevel: 78,
    predictedLevels: [
      { time: "14:00", energy: 85 },
      { time: "16:00", energy: 72 },
      { time: "18:00", energy: 68 },
      { time: "20:00", energy: 45 },
    ],
    recommendations: [
      "Toma un descanso de 10 min a las 15:30",
      "Evita cafeína después de las 16:00",
      "Programa tareas complejas antes de las 17:00",
    ],
  })

  const [isOfflineMode, setIsOfflineMode] = useState(false)
  const [flowStateMode, setFlowStateMode] = useState(false)
  const [currentLocation, setCurrentLocation] = useState("Casa")

  const [user, setUser] = useState<UserData>({
    name: "Juan",
    email: "juan@example.com",
    age: 28,
    weight: 75,
    height: 175,
    goal: "Pérdida de peso",
    activityLevel: "Moderado",
    dailyCalories: 1850,
    preferences: ["Mediterránea", "Baja en carbohidratos"],
    restrictions: ["Sin gluten"],
  })

  const [meals, setMeals] = useState<MealData[]>([
    {
      id: "1",
      name: "Avena con frutas y nueces",
      calories: 320,
      protein: 12,
      carbs: 45,
      fat: 8,
      completed: true,
      time: "08:00",
    },
    {
      id: "2",
      name: "Ensalada de pollo con quinoa",
      calories: 450,
      protein: 35,
      carbs: 40,
      fat: 15,
      completed: true,
      time: "13:00",
    },
    {
      id: "3",
      name: "Yogur griego con berries",
      calories: 180,
      protein: 15,
      carbs: 20,
      fat: 5,
      completed: false,
      time: "16:00",
    },
    {
      id: "4",
      name: "Salmón con vegetales al vapor",
      calories: 380,
      protein: 30,
      carbs: 25,
      fat: 18,
      completed: false,
      time: "20:00",
    },
  ])

  const [progressHistory, setProgressHistory] = useState<ProgressData[]>([
    { date: "2024-01-01", weight: 77.5, adherence: 60, calories: 1650, water: 1.8 },
    { date: "2024-01-02", weight: 77.2, adherence: 75, calories: 1750, water: 2.1 },
    { date: "2024-01-03", weight: 76.8, adherence: 90, calories: 1820, water: 2.3 },
    { date: "2024-01-04", weight: 76.5, adherence: 85, calories: 1780, water: 2.0 },
    { date: "2024-01-05", weight: 76.2, adherence: 95, calories: 1850, water: 2.4 },
    { date: "2024-01-06", weight: 75.8, adherence: 80, calories: 1720, water: 2.2 },
    { date: "2024-01-07", weight: 75.5, adherence: 85, calories: 1800, water: 2.1 },
  ])

  const [streak, setStreak] = useState(7)
  const [waterIntake, setWaterIntake] = useState(2.1)
  const [isLoading, setIsLoading] = useState(false)
  const [showCelebration, setShowCelebration] = useState(false)
  const [coachMessage, setCoachMessage] = useState("")
  const [userInput, setUserInput] = useState("")
  const router = useRouter()

  const [currentSchedule, setCurrentSchedule] = useState<DailySchedule>({
    date: new Date().toISOString().split("T")[0],
    activities: [
      {
        id: "1",
        title: "Despertar y rutina matutina",
        category: "personal",
        startTime: "06:00",
        endTime: "07:00",
        completed: true,
        priority: "high",
        notes: "Meditación 10 min + hidratación",
      },
      {
        id: "2",
        title: "Desayuno nutritivo",
        category: "meals",
        startTime: "07:00",
        endTime: "07:30",
        completed: true,
        priority: "high",
      },
      {
        id: "3",
        title: "Trabajo profundo - Proyecto principal",
        category: "work",
        startTime: "08:00",
        endTime: "11:00",
        completed: true,
        priority: "high",
        notes: "Bloque de concentración máxima",
      },
      {
        id: "4",
        title: "Ejercicio cardiovascular",
        category: "exercise",
        startTime: "11:00",
        endTime: "12:00",
        completed: false,
        priority: "medium",
      },
      {
        id: "5",
        title: "Almuerzo saludable",
        category: "meals",
        startTime: "13:00",
        endTime: "14:00",
        completed: true,
        priority: "high",
      },
      {
        id: "6",
        title: "Reuniones y colaboración",
        category: "work",
        startTime: "14:00",
        endTime: "17:00",
        completed: false,
        priority: "medium",
      },
      {
        id: "7",
        title: "Tiempo de estudio personal",
        category: "study",
        startTime: "17:30",
        endTime: "19:00",
        completed: false,
        priority: "medium",
        notes: "Curso online de desarrollo personal",
      },
      {
        id: "8",
        title: "Cena familiar",
        category: "meals",
        startTime: "20:00",
        endTime: "21:00",
        completed: false,
        priority: "high",
      },
      {
        id: "9",
        title: "Tiempo de ocio y relajación",
        category: "leisure",
        startTime: "21:00",
        endTime: "22:30",
        completed: false,
        priority: "low",
        notes: "Lectura o tiempo con familia",
      },
      {
        id: "10",
        title: "Preparación para dormir",
        category: "sleep",
        startTime: "22:30",
        endTime: "23:00",
        completed: false,
        priority: "high",
        notes: "Sin pantallas, rutina de relajación",
      },
    ],
    sleepQuality: 8,
    energyLevel: 7,
    productivityScore: 85,
  })

  const [lifeMetrics, setLifeMetrics] = useState({
    workLifeBalance: 78,
    sleepConsistency: 85,
    nutritionTiming: 92,
    exerciseFrequency: 70,
    personalGrowth: 88,
    socialConnection: 65,
  })

  const syncIoTDevice = (deviceId: string) => {
    setIoTDevices((prev) =>
      prev.map((device) =>
        device.id === deviceId ? { ...device, lastSync: "Sincronizando...", connected: true } : device,
      ),
    )

    setTimeout(() => {
      setIoTDevices((prev) =>
        prev.map((device) => (device.id === deviceId ? { ...device, lastSync: "Ahora" } : device)),
      )
    }, 2000)
  }

  const toggleOfflineMode = () => {
    setIsOfflineMode(!isOfflineMode)
  }

  const activateFlowState = () => {
    setFlowStateMode(true)
    // Simulate 25-minute focus session
    setTimeout(() => setFlowStateMode(false), 1500000)
  }

  const getLocationBasedSuggestions = () => {
    switch (currentLocation) {
      case "Gimnasio":
        return "Perfecto momento para hidratarte. Tu próxima comida post-entreno está en 45 min."
      case "Oficina":
        return "Considera una caminata de 5 min. Tu energía está en 78% - ideal para tareas creativas."
      case "Casa":
        return "Ambiente perfecto para meal prep. ¿Preparamos las comidas de mañana?"
      default:
        return "Mantén la consistencia sin importar dónde estés."
    }
  }

  const calculateDailyProgress = () => {
    const completedMeals = meals.filter((meal) => meal.completed).length
    return Math.round((completedMeals / meals.length) * 100)
  }

  const calculateTotalCalories = () => {
    return meals.filter((meal) => meal.completed).reduce((total, meal) => total + meal.calories, 0)
  }

  const calculateBMI = () => {
    const heightInM = user.height / 100
    return (user.weight / (heightInM * heightInM)).toFixed(1)
  }

  const calculateWeightLoss = () => {
    if (progressHistory.length < 2) return 0
    const firstWeight = progressHistory[0].weight
    const lastWeight = progressHistory[progressHistory.length - 1].weight
    return (firstWeight - lastWeight).toFixed(1)
  }

  const getAverageAdherence = () => {
    const total = progressHistory.reduce((sum, day) => sum + day.adherence, 0)
    return Math.round(total / progressHistory.length)
  }

  const toggleMealCompletion = (mealId: string) => {
    setMeals((prev) =>
      prev.map((meal) => {
        if (meal.id === mealId) {
          const newCompleted = !meal.completed
          if (newCompleted) {
            setShowCelebration(true)
            setTimeout(() => setShowCelebration(false), 2000)
          }
          return { ...meal, completed: newCompleted }
        }
        return meal
      }),
    )
  }

  const sendMessageToCoach = () => {
    if (!userInput.trim()) return

    setIsLoading(true)
    // Simulate AI response based on user input and data
    setTimeout(() => {
      let response = ""
      if (userInput.toLowerCase().includes("peso")) {
        response = `Basándome en tu progreso, has perdido ${calculateWeightLoss()}kg en las últimas semanas. Tu adherencia del ${getAverageAdherence()}% es excelente. Te sugiero mantener este ritmo y considerar agregar 15 minutos más de actividad física.`
      } else if (userInput.toLowerCase().includes("agua")) {
        response = `Tu consumo de agua actual es de ${waterIntake}L. Para optimizar tu metabolismo y ayudar con la pérdida de peso, te recomiendo aumentar a 2.5L diarios. ¿Te gustaría que configure recordatorios?`
      } else if (userInput.toLowerCase().includes("proteína")) {
        response = `Analizando tus comidas, estás consumiendo aproximadamente ${meals.reduce((total, meal) => total + meal.protein, 0)}g de proteína diaria. Para tu peso de ${user.weight}kg y objetivo de ${user.goal.toLowerCase()}, te recomiendo aumentar a 120-130g diarios.`
      } else {
        response = `He analizado tu consulta "${userInput}". Basándome en tu progreso actual (${calculateDailyProgress()}% hoy, racha de ${streak} días), te sugiero mantener la consistencia. ¿Hay algo específico sobre nutrición, ejercicio o hábitos que te gustaría mejorar?`
      }

      setCoachMessage(response)
      setUserInput("")
      setIsLoading(false)
    }, 1500)
  }

  const addWater = (amount: number) => {
    setWaterIntake((prev) => Math.round((prev + amount) * 10) / 10)
  }

  const dailyProgress = calculateDailyProgress()
  const totalCalories = calculateTotalCalories()
  const bmi = calculateBMI()
  const weightLoss = calculateWeightLoss()
  const averageAdherence = getAverageAdherence()

  const [dailyWisdom, setDailyWisdom] = useState<PhilosophicalWisdom>({
    category: "stoic",
    quote: "No es lo que te sucede, sino cómo reaccionas a ello lo que importa.",
    author: "Epicteto",
    application:
      "Cada comida es una oportunidad de elegir tu respuesta. No te juzgues por errores pasados, enfócate en la próxima decisión correcta.",
    context: "adherence",
  })

  const philosophicalWisdom: PhilosophicalWisdom[] = [
    {
      category: "stoic",
      quote: "Tienes poder sobre tu mente, no sobre los eventos externos. Date cuenta de esto y encontrarás fuerza.",
      author: "Marco Aurelio",
      application:
        "No necesitas ser perfecto hoy. Solo necesitas ser 1% mejor que ayer. Cada 'no' a la comida chatarra es un 'sí' a tu mejor versión.",
      context: "temptation",
    },
    {
      category: "kaizen",
      quote: "El mejoramiento continuo es mejor que la perfección retrasada.",
      author: "Filosofía Kaizen",
      application:
        "No necesitas ser perfecto hoy. Solo necesitas ser 1% mejor que ayer. Cada comida saludable es progreso.",
      context: "progress",
    },
    {
      category: "ikigai",
      quote:
        "Tu ikigai está en la intersección de lo que amas, lo que el mundo necesita, en lo que eres bueno y por lo que te pueden pagar.",
      author: "Filosofía Japonesa",
      application:
        "Cuidar tu cuerpo no es vanidad, es responsabilidad. Tu salud es tu contribución al mundo y a quienes amas.",
      context: "purpose",
    },
    {
      category: "wabi-sabi",
      quote: "La belleza está en la imperfección, la impermanencia y la incompletitud.",
      author: "Filosofía Wabi-Sabi",
      application:
        "Tu progreso no será lineal. Los días difíciles son parte del proceso. Acepta las imperfecciones y sigue adelante.",
      context: "setback",
    },
    {
      category: "discipline",
      quote: "La disciplina es elegir entre lo que quieres ahora y lo que más quieres.",
      author: "Abraham Lincoln",
      application:
        "Cada vez que eliges la comida saludable sobre el antojo, estás votando por la persona que quieres ser.",
      context: "choice",
    },
    {
      category: "stoic",
      quote: "Primero di a ti mismo qué clase de persona quieres ser, luego haz lo que tengas que hacer.",
      author: "Epicteto",
      application:
        "Define tu identidad: 'Soy una persona que cuida su cuerpo'. Luego actúa desde esa identidad, no desde tus impulsos.",
      context: "identity",
    },
    {
      category: "kaizen",
      quote: "Cuando cambias pequeñas cosas todos los días, al final obtienes grandes resultados.",
      author: "Filosofía Kaizen",
      application:
        "No subestimes el poder de completar una comida más hoy. Los pequeños actos consistentes crean transformaciones extraordinarias.",
      context: "consistency",
    },
  ]

  const getContextualWisdom = () => {
    const currentHour = new Date().getHours()
    const completedMeals = meals.filter((m) => m.completed).length

    if (dailyProgress === 100) {
      return philosophicalWisdom.find((w) => w.context === "progress") || dailyWisdom
    } else if (dailyProgress < 50 && currentHour > 16) {
      return philosophicalWisdom.find((w) => w.context === "discipline") || dailyWisdom
    } else if (streak > 5) {
      return philosophicalWisdom.find((w) => w.context === "consistency") || dailyWisdom
    } else if (averageAdherence < 70) {
      return philosophicalWisdom.find((w) => w.context === "setback") || dailyWisdom
    } else {
      return philosophicalWisdom.find((w) => w.context === "purpose") || dailyWisdom
    }
  }

  const getCategoryIcon = (category: LifeActivity["category"]) => {
    const icons = {
      sleep: "😴",
      work: "💼",
      study: "📚",
      exercise: "🏃‍♂️",
      meals: "🍽️",
      leisure: "🎮",
      personal: "🧘‍♂️",
      social: "👥",
    }
    return icons[category]
  }

  const getCategoryColor = (category: LifeActivity["category"]) => {
    const colors = {
      sleep: "bg-purple-100 border-purple-300 text-purple-800",
      work: "bg-blue-100 border-blue-300 text-blue-800",
      study: "bg-green-100 border-green-300 text-green-800",
      exercise: "bg-orange-100 border-orange-300 text-orange-800",
      meals: "bg-red-100 border-red-300 text-red-800",
      leisure: "bg-yellow-100 border-yellow-300 text-yellow-800",
      personal: "bg-indigo-100 border-indigo-300 text-indigo-800",
      social: "bg-pink-100 border-pink-300 text-pink-800",
    }
    return colors[category]
  }

  const toggleActivityCompletion = (activityId: string) => {
    setCurrentSchedule((prev) => ({
      ...prev,
      activities: prev.activities.map((activity) =>
        activity.id === activityId ? { ...activity, completed: !activity.completed } : activity,
      ),
    }))
  }

  const calculateLifeBalance = () => {
    const categories = currentSchedule.activities.reduce(
      (acc, activity) => {
        if (!acc[activity.category]) acc[activity.category] = { total: 0, completed: 0 }
        acc[activity.category].total++
        if (activity.completed) acc[activity.category].completed++
        return acc
      },
      {} as Record<string, { total: number; completed: number }>,
    )

    return Object.entries(categories).map(([category, data]) => ({
      category,
      completion: Math.round((data.completed / data.total) * 100),
    }))
  }

  const getTimeUntilNext = () => {
    const now = new Date()
    const currentTime = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`

    const nextActivity = currentSchedule.activities.find(
      (activity) => !activity.completed && activity.startTime > currentTime,
    )

    return nextActivity
  }

  const currentWisdom = getContextualWisdom()
  const lifeBalance = calculateLifeBalance()
  const nextActivity = getTimeUntilNext()
  const completedActivities = currentSchedule.activities.filter((a) => a.completed).length
  const totalActivities = currentSchedule.activities.length
  const dailyLifeProgress = Math.round((completedActivities / totalActivities) * 100)

  return (
    <div className="min-h-screen bg-background relative">
      {isOfflineMode && (
        <div className="fixed top-16 left-4 z-50 bg-orange-500 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
          <WifiOff className="h-3 w-3" />
          Modo Offline Activo
        </div>
      )}

      {flowStateMode && (
        <div className="fixed top-16 right-4 z-50 bg-purple-500 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2 animate-pulse">
          <Brain className="h-3 w-3" />
          Modo Flow Activo
        </div>
      )}

      {showCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-background p-8 rounded-2xl border shadow-2xl text-center animate-in zoom-in-50 duration-500">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-accent mb-2">¡Excelente!</h2>
            <p className="text-muted-foreground">Comida completada con éxito</p>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground">NexaFit</h1>
            <Badge variant="secondary" className="bg-accent text-accent-foreground">
              <Crown className="h-3 w-3 mr-1" />
              Premium
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <div className="absolute -top-1 -right-1 h-3 w-3 bg-accent rounded-full"></div>
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setActiveTab("settings")}>
              <Settings className="h-5 w-5" />
            </Button>
            <Avatar className="h-8 w-8">
              <AvatarImage src="/user-avatar.jpg" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 mb-6">
            <TabsTrigger value="home" className="flex items-center gap-2">
              <Home className="h-4 w-4" />
              <span className="hidden sm:inline">Inicio</span>
            </TabsTrigger>
            <TabsTrigger value="life-calendar" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span className="hidden sm:inline">Vida</span>
            </TabsTrigger>
            <TabsTrigger value="nutrition" className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              <span className="hidden sm:inline">Nutrición</span>
            </TabsTrigger>
            <TabsTrigger value="progress" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              <span className="hidden sm:inline">Progreso</span>
            </TabsTrigger>
            <TabsTrigger value="coach" className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">Coach</span>
            </TabsTrigger>
            <TabsTrigger value="social" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Social</span>
            </TabsTrigger>
          </TabsList>

          {/* Enhanced Home Tab */}
          <TabsContent value="home" className="space-y-6">
            <Card className="bg-gradient-to-r from-blue-500/5 to-purple-500/5 border-blue-500/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wifi className="h-5 w-5 text-blue-500" />
                  Centro de Control IoT
                </CardTitle>
                <CardDescription>Dispositivos conectados y métricas en tiempo real</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {iotDevices.map((device) => (
                    <div key={device.id} className="p-3 rounded-lg border bg-card">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {device.type === "smartwatch" && <Watch className="h-4 w-4 text-blue-500" />}
                          {device.type === "scale" && <Activity className="h-4 w-4 text-green-500" />}
                          {device.type === "sleep_tracker" && <Moon className="h-4 w-4 text-purple-500" />}
                          <span className="text-sm font-medium">{device.name}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className={`w-2 h-2 rounded-full ${device.connected ? "bg-green-500" : "bg-red-500"}`} />
                          {device.battery && (
                            <Badge variant="outline" className="text-xs">
                              <Battery className="h-3 w-3 mr-1" />
                              {device.battery}%
                            </Badge>
                          )}
                        </div>
                      </div>

                      {device.data && (
                        <div className="space-y-1 text-xs text-muted-foreground">
                          {device.type === "smartwatch" && (
                            <>
                              <div>❤️ {device.data.heartRate} bpm</div>
                              <div>👟 {device.data.steps.toLocaleString()} pasos</div>
                              <div>🔥 {device.data.calories} cal</div>
                            </>
                          )}
                          {device.type === "scale" && (
                            <>
                              <div>⚖️ {device.data.weight} kg</div>
                              <div>📊 {device.data.bodyFat}% grasa</div>
                              <div>💪 {device.data.muscle}% músculo</div>
                            </>
                          )}
                          {device.type === "sleep_tracker" && (
                            <>
                              <div>😴 Score: {device.data.sleepScore}/100</div>
                              <div>⚡ Readiness: {device.data.readiness}%</div>
                              <div>📈 HRV: {device.data.hrv}ms</div>
                            </>
                          )}
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-muted-foreground">{device.lastSync}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => syncIoTDevice(device.id)}
                          className="h-6 text-xs"
                        >
                          Sync
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Moon className="h-5 w-5 text-purple-500" />
                  Análisis de Sueño Avanzado
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-500">{sleepData.sleepScore}</div>
                    <div className="text-xs text-muted-foreground">Sleep Score</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{sleepData.deepSleep}h</div>
                    <div className="text-xs text-muted-foreground">Sueño Profundo</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{sleepData.remSleep}h</div>
                    <div className="text-xs text-muted-foreground">REM</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{sleepData.restingHeartRate}</div>
                    <div className="text-xs text-muted-foreground">FC Reposo</div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-purple-500/5 border-l-4 border-purple-500">
                  <p className="text-sm">
                    <strong>Optimización:</strong> Tu sueño profundo está excelente (1.8h). Para mejorar el REM, evita
                    pantallas 1h antes de dormir y mantén la temperatura a 18-20°C.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-orange-500" />
                  Predicción de Energía IA
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-500">{energyPrediction.currentLevel}%</div>
                    <div className="text-sm text-muted-foreground">Energía Actual</div>
                  </div>
                  <div className="flex-1">
                    <div className="space-y-2">
                      {energyPrediction.predictedLevels.map((level, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <span className="text-xs w-12">{level.time}</span>
                          <Progress value={level.energy} className="flex-1 h-2" />
                          <span className="text-xs w-8">{level.energy}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Recomendaciones IA:</h4>
                  {energyPrediction.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      <div className="w-4 h-4 rounded-full bg-orange-500/20 flex items-center justify-center mt-0.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                      </div>
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-green-500" />
                  Contexto Inteligente
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{currentLocation}</Badge>
                    <span className="text-sm text-muted-foreground">Ubicación actual</span>
                  </div>
                  <Button variant="outline" size="sm" onClick={activateFlowState} disabled={flowStateMode}>
                    <Brain className="h-4 w-4 mr-2" />
                    {flowStateMode ? "Flow Activo" : "Activar Flow"}
                  </Button>
                </div>

                <div className="p-3 rounded-lg bg-green-500/5 border-l-4 border-green-500">
                  <p className="text-sm">{getLocationBasedSuggestions()}</p>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={toggleOfflineMode}
                    className={isOfflineMode ? "bg-orange-500/10" : ""}
                  >
                    <WifiOff className="h-4 w-4 mr-2" />
                    {isOfflineMode ? "Salir Offline" : "Modo Offline"}
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4 mr-2" />
                    Compartir Estado
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Philosophical Wisdom Section */}
            <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm">🧘</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {currentWisdom.category === "stoic"
                      ? "Estoicismo"
                      : currentWisdom.category === "kaizen"
                        ? "Kaizen"
                        : currentWisdom.category === "ikigai"
                          ? "Ikigai"
                          : currentWisdom.category === "wabi-sabi"
                            ? "Wabi-Sabi"
                            : "Disciplina"}
                  </Badge>
                </div>
                <CardTitle className="text-lg leading-relaxed text-balance">"{currentWisdom.quote}"</CardTitle>
                <CardDescription className="text-sm font-medium">— {currentWisdom.author}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="p-3 rounded-lg bg-background/50 border">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    💡 <strong>Aplicación práctica:</strong> {currentWisdom.application}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Welcome Section with Life Overview */}
            <Card className="bg-gradient-to-r from-accent/10 to-primary/10 border-accent/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">¡Buen día, {user.name}!</CardTitle>
                    <CardDescription className="text-lg">
                      Progreso integral: {dailyLifeProgress}% del día completado • Racha nutricional: {streak} días
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className="bg-accent text-accent-foreground mb-2">
                      <Award className="h-4 w-4 mr-1" />
                      Racha: {streak}
                    </Badge>
                    {nextActivity && (
                      <div className="text-sm text-muted-foreground">
                        Próximo: {nextActivity.title} a las {nextActivity.startTime}
                      </div>
                    )}
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Life Balance Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-accent" />
                  Balance de Vida Integral
                </CardTitle>
                <CardDescription>Gestión holística de todas las áreas de tu vida moderna</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {lifeBalance.map(({ category, completion }) => (
                    <div key={category} className="text-center p-3 rounded-lg bg-muted">
                      <div className="text-2xl mb-1">{getCategoryIcon(category as LifeActivity["category"])}</div>
                      <div className="text-lg font-bold text-accent">{completion}%</div>
                      <div className="text-xs text-muted-foreground capitalize">{category}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progreso del día</span>
                    <span>{dailyLifeProgress}%</span>
                  </div>
                  <Progress value={dailyLifeProgress} className="h-3" />
                </div>

                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div className="text-center p-3 rounded-lg bg-muted">
                    <div className="text-2xl font-bold text-accent">
                      {completedActivities}/{totalActivities}
                    </div>
                    <div className="text-sm text-muted-foreground">Actividades</div>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-muted">
                    <div className="text-2xl font-bold text-accent">{currentSchedule.energyLevel}/10</div>
                    <div className="text-sm text-muted-foreground">Energía</div>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-muted">
                    <div className="text-2xl font-bold text-accent">{currentSchedule.productivityScore}%</div>
                    <div className="text-sm text-muted-foreground">Productividad</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Personal Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5 text-accent" />
                  Métricas Personales
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 rounded-lg bg-muted">
                    <div className="text-lg font-bold text-chart-1">{user.weight}kg</div>
                    <div className="text-sm text-muted-foreground">Peso Actual</div>
                    <div className="text-xs text-muted-foreground mt-1">BMI: {bmi}</div>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-muted">
                    <div className="text-lg font-bold text-chart-2">-{weightLoss}kg</div>
                    <div className="text-sm text-muted-foreground">Progreso</div>
                    <div className="text-xs text-muted-foreground mt-1">Últimas semanas</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <Button
                className="h-20 flex-col gap-2 bg-transparent"
                variant="outline"
                onClick={() => setActiveTab("life-calendar")}
              >
                <Calendar className="h-6 w-6" />
                Gestión de Vida
              </Button>
              <Button
                className="h-20 flex-col gap-2 bg-accent hover:bg-accent/90"
                onClick={() => setActiveTab("coach")}
              >
                <MessageCircle className="h-6 w-6" />
                Coach Integral
              </Button>
            </div>
          </TabsContent>

          {/* New Life Calendar Tab */}
          <TabsContent value="life-calendar" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-accent" />
                  Gestión Integral de Vida
                </CardTitle>
                <CardDescription>
                  Organiza cada aspecto de tu día para una vida equilibrada y productiva
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Life Metrics Dashboard */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="text-center p-3 rounded-lg bg-chart-1/10 border">
                    <div className="text-2xl font-bold text-chart-1">{lifeMetrics.workLifeBalance}%</div>
                    <div className="text-sm text-muted-foreground">Balance Trabajo-Vida</div>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-chart-2/10 border">
                    <div className="text-2xl font-bold text-chart-2">{lifeMetrics.sleepConsistency}%</div>
                    <div className="text-sm text-muted-foreground">Consistencia Sueño</div>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-chart-3/10 border">
                    <div className="text-2xl font-bold text-chart-3">{lifeMetrics.personalGrowth}%</div>
                    <div className="text-sm text-muted-foreground">Crecimiento Personal</div>
                  </div>
                </div>

                {/* Today's Schedule */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">📅 Agenda de Hoy</h3>
                    <Badge variant="outline">
                      {completedActivities}/{totalActivities} completadas
                    </Badge>
                  </div>

                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {currentSchedule.activities.map((activity) => (
                      <div
                        key={activity.id}
                        className={`flex items-center justify-between p-3 rounded-lg border transition-all duration-300 ${
                          activity.completed ? "bg-accent/5 border-accent/30" : "bg-background hover:bg-muted/50"
                        }`}
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <div className="text-lg">{getCategoryIcon(activity.category)}</div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h4
                                className={`font-medium ${activity.completed ? "line-through text-muted-foreground" : ""}`}
                              >
                                {activity.title}
                              </h4>
                              <Badge variant="outline" className={`text-xs ${getCategoryColor(activity.category)}`}>
                                {activity.category}
                              </Badge>
                              {activity.priority === "high" && (
                                <Badge variant="destructive" className="text-xs">
                                  Alta
                                </Badge>
                              )}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {activity.startTime} - {activity.endTime}
                              {activity.notes && ` • ${activity.notes}`}
                            </div>
                          </div>
                        </div>
                        <Button
                          variant={activity.completed ? "default" : "outline"}
                          size="sm"
                          onClick={() => toggleActivityCompletion(activity.id)}
                          className={activity.completed ? "bg-accent hover:bg-accent/90" : ""}
                        >
                          <Check className="h-4 w-4 mr-1" />
                          {activity.completed ? "Hecho" : "Completar"}
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Life Optimization Insights */}
                <div className="p-4 rounded-lg bg-primary/5 border-l-4 border-primary">
                  <h4 className="font-semibold text-sm mb-2">🎯 Insights de Optimización de Vida</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>
                      • <strong>Pico de productividad:</strong> Tus bloques de trabajo profundo (8-11am) muestran 95% de
                      efectividad
                    </p>
                    <p>
                      • <strong>Oportunidad de mejora:</strong> Considera agregar 15 min de meditación antes del trabajo
                    </p>
                    <p>
                      • <strong>Balance detectado:</strong> Excelente distribución entre trabajo (
                      {Math.round((3 / 10) * 100)}%) y vida personal ({Math.round((7 / 10) * 100)}%)
                    </p>
                    <p>
                      • <strong>Sugerencia Kaizen:</strong> Pequeño ajuste: mover el ejercicio 30 min antes para mejor
                      energía
                    </p>
                  </div>
                </div>

                {/* Quick Life Actions */}
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-12 bg-transparent">
                    <Plus className="h-4 w-4 mr-2" />
                    Agregar Actividad
                  </Button>
                  <Button variant="outline" className="h-12 bg-transparent">
                    <Settings className="h-4 w-4 mr-2" />
                    Optimizar Horarios
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced Nutrition Tab */}
          <TabsContent value="nutrition" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Plan Nutricional Personalizado</CardTitle>
                <CardDescription>
                  Basado en: {user.goal} • {user.activityLevel} • {user.preferences.join(", ")}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg bg-muted/50 border">
                  <h3 className="font-semibold mb-2">📊 Resumen Nutricional Diario</h3>
                  <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-chart-1">{user.dailyCalories}</div>
                      <div className="text-xs text-muted-foreground">Meta Calorías</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-chart-2">{totalCalories}</div>
                      <div className="text-xs text-muted-foreground">Consumidas</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-chart-3">
                        {meals.reduce((total, meal) => total + meal.protein, 0)}g
                      </div>
                      <div className="text-xs text-muted-foreground">Proteína</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-chart-4">
                        {meals.reduce((total, meal) => total + meal.carbs, 0)}g
                      </div>
                      <div className="text-xs text-muted-foreground">Carbos</div>
                    </div>
                  </div>
                </div>

                {meals.map((meal, index) => (
                  <div
                    key={meal.id}
                    className={`flex items-center justify-between p-4 rounded-lg border transition-all duration-300 ${meal.completed ? "bg-accent/5 border-accent/30" : "bg-background"}`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className={`font-semibold ${meal.completed ? "line-through text-muted-foreground" : ""}`}>
                          {["🌅 Desayuno", "🌞 Almuerzo", "🍎 Merienda", "🌙 Cena"][index]}
                        </h3>
                        <span className="text-sm text-muted-foreground">({meal.time})</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {meal.name} - {meal.calories} kcal
                      </p>
                      <div className="text-xs text-muted-foreground mt-1">
                        P: {meal.protein}g • C: {meal.carbs}g • G: {meal.fat}g
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant={meal.completed ? "default" : "outline"}
                        size="sm"
                        onClick={() => toggleMealCompletion(meal.id)}
                        className={meal.completed ? "bg-accent hover:bg-accent/90" : ""}
                      >
                        <Check className="h-4 w-4 mr-1" />
                        {meal.completed ? "Completado" : "Completar"}
                      </Button>
                      <Button variant="ghost" size="sm">
                        📋 Receta
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced Progress Tab */}
          <TabsContent value="progress" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Análisis de Progreso Premium</CardTitle>
                <CardDescription>Analytics avanzado con datos reales y predicciones de IA</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 rounded-lg bg-chart-1/10 border">
                    <div className="text-3xl font-bold text-chart-1">{averageAdherence}%</div>
                    <div className="text-sm text-muted-foreground">Adherencia Promedio</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {averageAdherence > 80 ? "📈 Excelente" : averageAdherence > 60 ? "📊 Bueno" : "📉 Mejorable"}
                    </div>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-chart-2/10 border">
                    <div className="text-3xl font-bold text-chart-2">-{weightLoss}kg</div>
                    <div className="text-sm text-muted-foreground">Peso Perdido</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {progressHistory.length} días de seguimiento
                    </div>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-chart-3/10 border">
                    <div className="text-3xl font-bold text-chart-3">{streak}</div>
                    <div className="text-sm text-muted-foreground">Racha Actual</div>
                    <div className="text-xs text-muted-foreground mt-1">Mejor: {Math.max(streak, 12)} días</div>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-muted/50 border">
                  <h3 className="font-semibold mb-3">🎯 Predicción IA Personalizada</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Basándome en tu adherencia del {averageAdherence}% y pérdida de {weightLoss}kg en{" "}
                    {progressHistory.length} días, podrías alcanzar tu objetivo en aproximadamente{" "}
                    {Math.ceil(
                      (10 - Number.parseFloat(weightLoss)) /
                        ((Number.parseFloat(weightLoss) / progressHistory.length) * 7),
                    )}{" "}
                    semanas manteniendo este ritmo.
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="secondary">
                      {averageAdherence > 85 ? "Tendencia excelente" : "Tendencia positiva"}
                    </Badge>
                    <Badge variant="outline">Meta alcanzable</Badge>
                    {Number.parseFloat(weightLoss) > 1 && <Badge variant="outline">Progreso acelerado</Badge>}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold">📈 Historial Semanal</h3>
                  <div className="space-y-2">
                    {progressHistory.slice(-7).map((day, index) => (
                      <div key={day.date} className="flex items-center justify-between p-2 rounded border">
                        <div className="flex items-center gap-3">
                          <div className="text-sm font-medium">Día {index + 1}</div>
                          <div className="text-xs text-muted-foreground">{day.weight}kg</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={day.adherence} className="w-16 h-2" />
                          <span className="text-xs text-muted-foreground w-8">{day.adherence}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-12 bg-transparent">
                    <Download className="h-4 w-4 mr-2" />
                    Exportar PDF
                  </Button>
                  <Button variant="outline" className="h-12 bg-transparent">
                    <Share2 className="h-4 w-4 mr-2" />
                    Compartir progreso
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced Coach Tab */}
          <TabsContent value="coach" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-accent" />
                  Coach AI Premium con Sabiduría Filosófica
                </CardTitle>
                <CardDescription>
                  Asistente que combina ciencia nutricional con filosofía de vida para transformación integral
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Philosophical Insight */}
                <div className="p-4 rounded-lg bg-primary/5 border-l-4 border-primary">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-sm">🎯</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm mb-2">Reflexión del Día - Método Kaizen</h4>
                      <p className="text-sm text-muted-foreground">
                        {dailyProgress === 100
                          ? "Hoy has demostrado que la excelencia es un hábito, no un acto. Como dice Aristóteles: 'Somos lo que hacemos repetidamente'. Tu consistencia de hoy construye la persona extraordinaria del mañana."
                          : dailyProgress > 75
                            ? "Estás aplicando perfectamente el principio Kaizen: mejora continua sin perfección. Cada comida completada es una victoria que se acumula hacia tu transformación total."
                            : "Recuerda el concepto japonés de 'Nana korobi ya oki' - caerse siete veces, levantarse ocho. Hoy no ha terminado, y cada momento es una nueva oportunidad de elegir tu grandeza."}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="p-4 rounded-lg bg-muted">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                        <Zap className="h-4 w-4 text-accent-foreground" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">
                          "¡Hola {user.name}! Como tu coach integral, veo más que números: veo tu potencial. Con{" "}
                          {averageAdherence}% de adherencia y -{weightLoss}kg perdidos, estás demostrando que tienes el
                          'ikigai' de la transformación personal.
                          {dailyProgress < 75
                            ? "Apliquemos el estoicismo: no puedes controlar los antojos del pasado, pero SÍ puedes controlar tu próxima decisión. ¿Qué elegiría la mejor versión de ti mismo ahora?"
                            : "Tu disciplina refleja la sabiduría de Marco Aurelio: 'Tienes poder sobre tu mente'. Estás construyendo no solo un cuerpo más saludable, sino un carácter más fuerte."}
                          "
                        </p>
                        <div className="text-xs text-muted-foreground mt-2">
                          Análisis integral: nutrición + filosofía de vida
                        </div>
                      </div>
                    </div>
                  </div>

                  {coachMessage && (
                    <div className="p-4 rounded-lg bg-primary/5 border-l-4 border-primary animate-in slide-in-from-left-5 duration-500">
                      <p className="text-sm">
                        🧠 <strong>Respuesta Filosófica del Coach:</strong> {coachMessage}
                      </p>
                    </div>
                  )}

                  <div className="p-4 rounded-lg bg-accent/5 border-l-4 border-accent">
                    <p className="text-sm">
                      🌸 <strong>Sabiduría Wabi-Sabi:</strong>
                      {dailyProgress === 100
                        ? "La perfección de hoy es hermosa, pero recuerda: mañana será un nuevo lienzo. La belleza está en el proceso continuo, no en la perfección sostenida."
                        : dailyProgress > 75
                          ? "Tu progreso imperfecto es más valioso que la perfección teórica. Cada paso, incluso los vacilantes, te acerca a tu mejor versión."
                          : "Los días difíciles son maestros disfrazados. En la filosofía japonesa, las grietas reparadas con oro (kintsugi) hacen al objeto más hermoso. Tus desafíos de hoy te harán más fuerte mañana."}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2 flex-wrap">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setUserInput("Necesito motivación estoica para mantener mi disciplina")
                      sendMessageToCoach()
                    }}
                  >
                    🏛️ Sabiduría Estoica
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setUserInput("Explícame cómo aplicar Kaizen a mi nutrición")
                      sendMessageToCoach()
                    }}
                  >
                    🎯 Método Kaizen
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setUserInput("¿Cuál es mi ikigai en esta transformación?")
                      sendMessageToCoach()
                    }}
                  >
                    🌅 Encuentra tu Ikigai
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setUserInput("Ayúdame a aceptar mis imperfecciones con Wabi-Sabi")
                      sendMessageToCoach()
                    }}
                  >
                    🌸 Belleza Imperfecta
                  </Button>
                </div>

                <div className="border rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageCircle className="h-4 w-4" />
                    <span className="text-sm font-medium">Consulta Personalizada</span>
                  </div>
                  <div className="flex gap-2">
                    <Input
                      value={userInput}
                      onChange={(e) => setUserInput(e.target.value)}
                      className="flex-1"
                      placeholder="Pregunta sobre nutrición, peso, hábitos..."
                      onKeyPress={(e) => e.key === "Enter" && sendMessageToCoach()}
                    />
                    <Button
                      size="sm"
                      className="bg-accent hover:bg-accent/90"
                      onClick={sendMessageToCoach}
                      disabled={isLoading || !userInput.trim()}
                    >
                      {isLoading ? "..." : "Enviar"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced Social Tab */}
          <TabsContent value="social" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-accent" />
                  Comunidad NexaFit Premium
                </CardTitle>
                <CardDescription>
                  Tu rendimiento: Top {Math.ceil((averageAdherence / 100) * 20)}% • Racha: {streak} días
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 rounded-lg bg-muted border">
                    <div className="text-2xl font-bold text-accent">
                      #{Math.ceil(20 - (averageAdherence / 100) * 15)}
                    </div>
                    <div className="text-sm text-muted-foreground">Ranking Semanal</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {averageAdherence > 85 ? "🔥 En racha" : "📈 Subiendo"}
                    </div>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-muted border">
                    <div className="text-2xl font-bold text-accent">
                      {Math.floor(averageAdherence / 20) + Math.floor(streak / 5)}
                    </div>
                    <div className="text-sm text-muted-foreground">Logros Desbloqueados</div>
                    <div className="text-xs text-muted-foreground mt-1">Esta semana</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold">🏆 Desafíos Activos</h3>
                  <div className="p-3 rounded-lg border">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Desafío 7 Días Perfectos</div>
                        <div className="text-sm text-muted-foreground">Completa tu plan 7 días seguidos</div>
                      </div>
                      <Badge variant="secondary">{Math.min(streak, 7)}/7 días</Badge>
                    </div>
                    <Progress value={(Math.min(streak, 7) / 7) * 100} className="h-2 mt-2" />
                  </div>

                  <div className="p-3 rounded-lg border">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Maestro de Hidratación</div>
                        <div className="text-sm text-muted-foreground">Mantén 2L+ de agua por 5 días</div>
                      </div>
                      <Badge variant="secondary">{waterIntake >= 2 ? "✅" : `${waterIntake}/2L`}</Badge>
                    </div>
                    <Progress value={Math.min((waterIntake / 2) * 100, 100)} className="h-2 mt-2" />
                  </div>

                  <div className="p-3 rounded-lg border">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Pérdida Consistente</div>
                        <div className="text-sm text-muted-foreground">Pierde peso de forma sostenible</div>
                      </div>
                      <Badge variant="secondary">
                        {Number.parseFloat(weightLoss) > 0 ? `✅ -${weightLoss}kg` : "En progreso"}
                      </Badge>
                    </div>
                    <Progress value={Math.min(Number.parseFloat(weightLoss) * 20, 100)} className="h-2 mt-2" />
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold">👥 Ranking de Amigos</h3>
                  <div className="space-y-2">
                    {[
                      { name: "María G.", adherence: 92, streak: 12, position: 1 },
                      { name: "Tu", adherence: averageAdherence, streak: streak, position: 2 },
                      { name: "Carlos R.", adherence: 78, streak: 8, position: 3 },
                      { name: "Ana L.", adherence: 85, streak: 15, position: 4 },
                    ]
                      .sort((a, b) => b.adherence - a.adherence)
                      .map((friend, index) => (
                        <div
                          key={friend.name}
                          className={`flex items-center justify-between p-2 rounded border ${friend.name === "Tu" ? "bg-accent/10 border-accent/30" : ""}`}
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs font-bold">
                              {index + 1}
                            </div>
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="text-xs">
                                {friend.name === "Tu"
                                  ? user.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")
                                  : friend.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span className={`text-sm ${friend.name === "Tu" ? "font-semibold" : ""}`}>
                              {friend.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              {friend.adherence}%
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              🔥{friend.streak}
                            </Badge>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                <Button className="w-full bg-accent hover:bg-accent/90">🎯 Unirse a nuevo desafío premium</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

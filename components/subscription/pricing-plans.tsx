"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Check, Zap, Users, Crown } from "lucide-react"
import { formatPrice } from "@/lib/subscription/utils"

interface PricingPlan {
  id: string
  name: string
  description: string
  price_amount: number
  billing_interval: string
  trial_period_days: number
  features: string[]
  stripe_price_id: string
  popular?: boolean
}

interface PricingPlansProps {
  plans: PricingPlan[]
  currentPlan?: string
  onSelectPlan: (priceId: string) => void
}

export function PricingPlans({ plans, currentPlan, onSelectPlan }: PricingPlansProps) {
  const [isYearly, setIsYearly] = useState(true)

  const monthlyPlans = plans.filter((plan) => plan.billing_interval === "month")
  const yearlyPlans = plans.filter((plan) => plan.billing_interval === "year")
  const displayPlans = isYearly ? yearlyPlans : monthlyPlans

  const getPlanIcon = (planName: string) => {
    if (planName.toLowerCase().includes("familiar")) return Users
    if (planName.toLowerCase().includes("premium")) return Crown
    return Zap
  }

  const getPlanColor = (planName: string) => {
    if (planName.toLowerCase().includes("familiar")) return "from-blue-500 to-cyan-500"
    if (planName.toLowerCase().includes("premium")) return "from-purple-500 to-pink-500"
    return "from-green-500 to-emerald-500"
  }

  const getMonthlyEquivalent = (yearlyAmount: number) => {
    return Math.round(yearlyAmount / 12)
  }

  return (
    <div className="space-y-8">
      {/* Billing Toggle */}
      <div className="flex items-center justify-center gap-4">
        <span className={`text-sm ${!isYearly ? "font-medium" : "text-gray-500"}`}>Mensual</span>
        <Switch checked={isYearly} onCheckedChange={setIsYearly} />
        <span className={`text-sm ${isYearly ? "font-medium" : "text-gray-500"}`}>Anual</span>
        {isYearly && (
          <Badge variant="secondary" className="ml-2">
            Ahorra 33%
          </Badge>
        )}
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {displayPlans.map((plan) => {
          const Icon = getPlanIcon(plan.name)
          const isCurrentPlan = currentPlan === plan.stripe_price_id
          const isPopular = plan.name.toLowerCase().includes("premium") && plan.billing_interval === "year"

          return (
            <Card
              key={plan.id}
              className={`relative ${isPopular ? "ring-2 ring-purple-500 scale-105" : ""} ${isCurrentPlan ? "ring-2 ring-green-500" : ""}`}
            >
              {isPopular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">Más Popular</Badge>
                </div>
              )}

              <CardHeader className="text-center pb-4">
                <div
                  className={`w-12 h-12 mx-auto rounded-full bg-gradient-to-r ${getPlanColor(plan.name)} flex items-center justify-center mb-4`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{plan.description}</p>

                <div className="mt-4">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-3xl font-bold">
                      {formatPrice(isYearly ? getMonthlyEquivalent(plan.price_amount) : plan.price_amount)}
                    </span>
                    <span className="text-gray-500">/mes</span>
                  </div>

                  {isYearly && (
                    <p className="text-sm text-gray-500 mt-1">
                      Facturado anualmente ({formatPrice(plan.price_amount)})
                    </p>
                  )}

                  {plan.trial_period_days > 0 && (
                    <Badge variant="outline" className="mt-2">
                      {plan.trial_period_days} días gratis
                    </Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Features List */}
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Action Button */}
                <Button
                  className={`w-full mt-6 ${isPopular ? "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600" : ""}`}
                  variant={isCurrentPlan ? "outline" : "default"}
                  disabled={isCurrentPlan}
                  onClick={() => onSelectPlan(plan.stripe_price_id)}
                >
                  {isCurrentPlan ? "Plan Actual" : "Seleccionar Plan"}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Money Back Guarantee */}
      <div className="text-center py-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-950/20 rounded-full">
          <Check className="w-4 h-4 text-green-600" />
          <span className="text-sm text-green-700 dark:text-green-400">Garantía de devolución de 30 días</span>
        </div>
      </div>
    </div>
  )
}

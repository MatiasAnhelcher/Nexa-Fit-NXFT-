import { createServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { PricingPlans } from "@/components/subscription/pricing-plans"
import { getUserSubscription } from "@/lib/subscription/utils"

export default async function PricingPage() {
  const supabase = createServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/auth/login")

  const { data: plans } = await supabase
    .from("subscription_plans")
    .select("*")
    .eq("is_active", true)
    .order("price_amount", { ascending: true })

  const currentSubscription = await getUserSubscription(user.id)

  const handleSelectPlan = async (priceId: string) => {
    "use server"
    // This will be handled by the client component
  }

  return (
    <div className="container mx-auto p-4 max-w-7xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Elige tu Plan Premium</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Desbloquea todo el potencial de NexaFit con nuestras funciones premium. Comienza con 7 días gratis.
        </p>
      </div>

      <PricingPlans
        plans={plans || []}
        currentPlan={currentSubscription?.plan?.stripe_price_id}
        onSelectPlan={handleSelectPlan}
      />
    </div>
  )
}

import { createServerClient } from "@/lib/supabase/server"

export async function getUserSubscription(userId: string) {
  const supabase = createServerClient()

  const { data: subscription } = await supabase
    .from("user_subscriptions")
    .select(`
      *,
      plan:subscription_plans(*)
    `)
    .eq("user_id", userId)
    .eq("status", "active")
    .single()

  return subscription
}

export async function hasActiveSubscription(userId: string): Promise<boolean> {
  const subscription = await getUserSubscription(userId)
  return !!subscription && ["active", "trialing"].includes(subscription.status)
}

export async function isInTrialPeriod(userId: string): Promise<boolean> {
  const subscription = await getUserSubscription(userId)
  if (!subscription) return false

  const now = new Date()
  const trialEnd = subscription.trial_end ? new Date(subscription.trial_end) : null

  return subscription.status === "trialing" && trialEnd && now < trialEnd
}

export async function canAccessPremiumFeature(userId: string, featureName: string): Promise<boolean> {
  const hasSubscription = await hasActiveSubscription(userId)
  const inTrial = await isInTrialPeriod(userId)

  return hasSubscription || inTrial
}

export async function trackFeatureUsage(userId: string, featureName: string, metadata: any = {}) {
  const supabase = createServerClient()

  await supabase.from("feature_usage").insert({
    user_id: userId,
    feature_name: featureName,
    metadata,
  })
}

export function formatPrice(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount / 100)
}

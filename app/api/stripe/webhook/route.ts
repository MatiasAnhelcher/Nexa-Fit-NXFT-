import { stripe } from "@/lib/stripe/config"
import { createServerClient } from "@/lib/supabase/server"
import { headers } from "next/headers"

export async function POST(req: Request) {
  const body = await req.text()
  const signature = headers().get("stripe-signature")!

  let event

  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (err) {
    console.error("Webhook signature verification failed:", err)
    return Response.json({ error: "Invalid signature" }, { status: 400 })
  }

  const supabase = createServerClient()

  try {
    switch (event.type) {
      case "checkout.session.completed":
        await handleCheckoutCompleted(supabase, event.data.object)
        break

      case "customer.subscription.created":
      case "customer.subscription.updated":
        await handleSubscriptionUpdated(supabase, event.data.object)
        break

      case "customer.subscription.deleted":
        await handleSubscriptionDeleted(supabase, event.data.object)
        break

      case "invoice.payment_succeeded":
        await handlePaymentSucceeded(supabase, event.data.object)
        break

      case "invoice.payment_failed":
        await handlePaymentFailed(supabase, event.data.object)
        break

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return Response.json({ received: true })
  } catch (error) {
    console.error("Webhook handler error:", error)
    return Response.json({ error: "Webhook handler failed" }, { status: 500 })
  }
}

async function handleCheckoutCompleted(supabase: any, session: any) {
  const userId = session.metadata?.userId
  if (!userId) return

  // Record coupon redemption if used
  if (session.metadata?.couponCode) {
    const { data: coupon } = await supabase
      .from("coupon_codes")
      .select("id")
      .eq("code", session.metadata.couponCode.toUpperCase())
      .single()

    if (coupon) {
      await supabase.from("coupon_redemptions").insert({
        user_id: userId,
        coupon_id: coupon.id,
      })

      // Update redemption count
      await supabase.rpc("increment_coupon_redemptions", {
        coupon_id: coupon.id,
      })
    }
  }
}

async function handleSubscriptionUpdated(supabase: any, subscription: any) {
  const userId = subscription.metadata?.userId
  if (!userId) return

  // Get plan details
  const priceId = subscription.items.data[0]?.price.id
  const { data: plan } = await supabase.from("subscription_plans").select("id").eq("stripe_price_id", priceId).single()

  const subscriptionData = {
    user_id: userId,
    stripe_customer_id: subscription.customer,
    stripe_subscription_id: subscription.id,
    plan_id: plan?.id,
    status: subscription.status,
    current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
    current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
    trial_start: subscription.trial_start ? new Date(subscription.trial_start * 1000).toISOString() : null,
    trial_end: subscription.trial_end ? new Date(subscription.trial_end * 1000).toISOString() : null,
    cancel_at_period_end: subscription.cancel_at_period_end,
    canceled_at: subscription.canceled_at ? new Date(subscription.canceled_at * 1000).toISOString() : null,
    updated_at: new Date().toISOString(),
  }

  await supabase.from("user_subscriptions").upsert(subscriptionData, {
    onConflict: "stripe_subscription_id",
  })
}

async function handleSubscriptionDeleted(supabase: any, subscription: any) {
  await supabase
    .from("user_subscriptions")
    .update({
      status: "canceled",
      canceled_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("stripe_subscription_id", subscription.id)
}

async function handlePaymentSucceeded(supabase: any, invoice: any) {
  const subscription = await stripe.subscriptions.retrieve(invoice.subscription)
  const userId = subscription.metadata?.userId

  if (!userId) return

  const { data: userSubscription } = await supabase
    .from("user_subscriptions")
    .select("id")
    .eq("stripe_subscription_id", subscription.id)
    .single()

  if (userSubscription) {
    await supabase.from("payment_history").insert({
      user_id: userId,
      subscription_id: userSubscription.id,
      stripe_payment_intent_id: invoice.payment_intent,
      stripe_invoice_id: invoice.id,
      amount: invoice.amount_paid,
      currency: invoice.currency,
      status: "succeeded",
      payment_method: "card",
    })
  }
}

async function handlePaymentFailed(supabase: any, invoice: any) {
  const subscription = await stripe.subscriptions.retrieve(invoice.subscription)
  const userId = subscription.metadata?.userId

  if (!userId) return

  const { data: userSubscription } = await supabase
    .from("user_subscriptions")
    .select("id")
    .eq("stripe_subscription_id", subscription.id)
    .single()

  if (userSubscription) {
    await supabase.from("payment_history").insert({
      user_id: userId,
      subscription_id: userSubscription.id,
      stripe_invoice_id: invoice.id,
      amount: invoice.amount_due,
      currency: invoice.currency,
      status: "failed",
      failure_reason: invoice.last_finalization_error?.message || "Payment failed",
    })
  }
}

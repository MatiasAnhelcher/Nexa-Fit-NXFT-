import { stripe } from "@/lib/stripe/config"
import { createServerClient } from "@/lib/supabase/server"
import { headers } from "next/headers"

export async function POST(req: Request) {
  try {
    const { priceId, couponCode } = await req.json()

    const supabase = createServerClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get or create Stripe customer
    let customerId: string

    const { data: existingSubscription } = await supabase
      .from("user_subscriptions")
      .select("stripe_customer_id")
      .eq("user_id", user.id)
      .single()

    if (existingSubscription?.stripe_customer_id) {
      customerId = existingSubscription.stripe_customer_id
    } else {
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: {
          userId: user.id,
        },
      })
      customerId = customer.id
    }

    // Validate coupon if provided
    let coupon: string | undefined
    if (couponCode) {
      const { data: couponData } = await supabase
        .from("coupon_codes")
        .select("*")
        .eq("code", couponCode.toUpperCase())
        .eq("is_active", true)
        .single()

      if (couponData) {
        // Check if coupon is still valid
        const now = new Date()
        const expiresAt = couponData.expires_at ? new Date(couponData.expires_at) : null

        if (!expiresAt || now < expiresAt) {
          if (!couponData.max_redemptions || couponData.current_redemptions < couponData.max_redemptions) {
            coupon = couponData.stripe_coupon_id || couponCode.toUpperCase()
          }
        }
      }
    }

    const origin = headers().get("origin") || "http://localhost:3000"

    // Create Checkout Session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${origin}/subscription/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/subscription/pricing`,
      allow_promotion_codes: true,
      discounts: coupon ? [{ coupon }] : undefined,
      subscription_data: {
        trial_period_days: 7, // 7-day trial for all plans
        metadata: {
          userId: user.id,
        },
      },
      metadata: {
        userId: user.id,
        couponCode: couponCode || "",
      },
    })

    return Response.json({ sessionId: session.id, url: session.url })
  } catch (error) {
    console.error("Error creating checkout session:", error)
    return Response.json({ error: "Failed to create checkout session" }, { status: 500 })
  }
}

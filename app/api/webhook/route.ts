import { createServiceClient } from '@/lib/supabase/server'
import { verifyWebhookSignature, type LemonSqueezyWebhookPayload } from '@/lib/lemonsqueezy'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text()
    const signature = request.headers.get('x-signature') || ''

    // 1. Verify webhook signature
    const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET
    if (!secret) {
      console.error('[webhook] LEMONSQUEEZY_WEBHOOK_SECRET not set')
      return NextResponse.json({ error: 'misconfigured' }, { status: 500 })
    }

    const isValid = verifyWebhookSignature(rawBody, signature, secret)
    if (!isValid) {
      console.warn('[webhook] Invalid signature')
      return NextResponse.json({ error: 'invalid_signature' }, { status: 401 })
    }

    // 2. Parse payload
    const payload: LemonSqueezyWebhookPayload = JSON.parse(rawBody)
    const eventName = payload.meta.event_name
    const attrs = payload.data.attributes
    const userEmail = attrs.user_email
    const customerId = String(payload.data.attributes.customer_id)
    const subscriptionId = payload.data.id

    console.log(`[webhook] Event: ${eventName}, Email: ${userEmail}`)

    // Dùng service role để bypass RLS
    const supabase = createServiceClient()

    switch (eventName) {
      case 'subscription_created':
      case 'subscription_resumed': {
        // Nâng cấp lên Pro
        const { error } = await supabase
          .from('profiles')
          .update({
            plan: 'pro',
            lemon_customer_id: customerId,
            lemon_subscription_id: subscriptionId,
          })
          .eq('email', userEmail)

        if (error) {
          console.error('[webhook] Failed to upgrade user:', error)
          return NextResponse.json({ error: 'db_error' }, { status: 500 })
        }

        console.log(`[webhook] Upgraded ${userEmail} to Pro`)
        break
      }

      case 'subscription_cancelled':
      case 'subscription_expired':
      case 'subscription_paused': {
        // Hạ xuống Free
        const { error } = await supabase
          .from('profiles')
          .update({ plan: 'free' })
          .eq('lemon_customer_id', customerId)

        if (error) {
          console.error('[webhook] Failed to downgrade user:', error)
          return NextResponse.json({ error: 'db_error' }, { status: 500 })
        }

        console.log(`[webhook] Downgraded customer ${customerId} to Free`)
        break
      }

      default:
        console.log(`[webhook] Unhandled event: ${eventName}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('[webhook] Unexpected error:', error)
    return NextResponse.json({ error: 'server_error' }, { status: 500 })
  }
}

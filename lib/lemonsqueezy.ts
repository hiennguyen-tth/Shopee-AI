import crypto from 'crypto'

// -----------------------------------------------
// Verify webhook signature từ Lemon Squeezy
// -----------------------------------------------
export function verifyWebhookSignature(
  rawBody: string,
  signature: string,
  secret: string
): boolean {
  const hmac = crypto.createHmac('sha256', secret)
  hmac.update(rawBody)
  const digest = hmac.digest('hex')
  return crypto.timingSafeEqual(Buffer.from(digest, 'hex'), Buffer.from(signature, 'hex'))
}

// -----------------------------------------------
// Lemon Squeezy event types
// -----------------------------------------------
export type LemonSqueezyEvent =
  | 'subscription_created'
  | 'subscription_updated'
  | 'subscription_cancelled'
  | 'subscription_resumed'
  | 'subscription_expired'
  | 'subscription_paused'
  | 'subscription_unpaused'
  | 'order_created'

export interface LemonSqueezyWebhookPayload {
  meta: {
    event_name: LemonSqueezyEvent
    custom_data?: {
      user_id?: string
      user_email?: string
    }
  }
  data: {
    id: string
    type: string
    attributes: {
      status: string
      customer_id: number
      user_email: string
      user_name: string
      product_name: string
      variant_name: string
      renews_at: string | null
      ends_at: string | null
      trial_ends_at: string | null
      first_subscription_item?: {
        subscription_id: number
      }
    }
  }
}

// -----------------------------------------------
// Tạo URL checkout với pre-filled email
// -----------------------------------------------
export function getCheckoutUrl(email?: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL!
  if (!email) return baseUrl

  const url = new URL(baseUrl)
  url.searchParams.set('checkout[email]', email)
  return url.toString()
}

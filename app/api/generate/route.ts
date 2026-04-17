import { createClient } from '@/lib/supabase/server'
import { generateDescription } from '@/lib/claude'
import { isNewDay } from '@/lib/utils'
import { NextRequest, NextResponse } from 'next/server'

const FREE_DAILY_LIMIT = 5
const FREE_MAX_COUNT = 1   // Free chỉ tạo 1 phiên bản/lần
const PRO_MAX_COUNT = 3    // Pro tạo tối đa 3 phiên bản/lần

export async function POST(request: NextRequest) {
  try {
    // 1. Xác thực session
    const supabase = createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
    }

    // 2. Lấy profile
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    if (profileError || !profile) {
      return NextResponse.json({ error: 'profile_not_found' }, { status: 404 })
    }

    // 3. Parse request body
    const body = await request.json()
    const { productName, category, features, price, keywords = [], tone, count: requestedCount } = body

    // Validate required fields
    if (!productName || !category || !features || !tone) {
      return NextResponse.json(
        { error: 'missing_required_fields', message: 'Vui lòng điền đầy đủ thông tin sản phẩm' },
        { status: 400 }
      )
    }

    // 4. Kiểm tra và enforce limits theo plan
    const maxCount = profile.plan === 'pro' ? PRO_MAX_COUNT : FREE_MAX_COUNT
    const count = Math.min(Math.max(1, requestedCount || 1), maxCount)

    if (profile.plan === 'free') {
      // Reset credits nếu qua ngày mới
      if (isNewDay(profile.credits_reset_at)) {
        await supabase
          .from('profiles')
          .update({ credits_used_today: 0, credits_reset_at: new Date().toISOString() })
          .eq('id', user.id)

        profile.credits_used_today = 0
      }

      // Kiểm tra credits
      if (profile.credits_used_today >= FREE_DAILY_LIMIT) {
        return NextResponse.json(
          {
            error: 'out_of_credits',
            message: `Bạn đã dùng hết ${FREE_DAILY_LIMIT} lượt miễn phí hôm nay. Nâng cấp Pro để dùng không giới hạn!`,
          },
          { status: 403 }
        )
      }
    }

    // 5. Gọi Claude API
    const result = await generateDescription({
      productName,
      category,
      features,
      price,
      keywords,
      tone,
      count,
    })

    // 6. Tăng credits_used_today (chỉ free plan)
    if (profile.plan === 'free') {
      await supabase
        .from('profiles')
        .update({ credits_used_today: (profile.credits_used_today || 0) + 1 })
        .eq('id', user.id)
    }

    // 7. Lưu vào bảng generations
    await supabase.from('generations').insert({
      user_id: user.id,
      product_name: productName,
      category,
      features,
      price: price || null,
      tone,
      keywords,
      result,
      count,
    })

    // 8. Trả về kết quả
    return NextResponse.json({
      result,
      creditsRemaining: profile.plan === 'pro'
        ? null
        : Math.max(0, FREE_DAILY_LIMIT - (profile.credits_used_today || 0) - 1),
      plan: profile.plan,
    })
  } catch (error) {
    console.error('[/api/generate] Error:', error)

    if (error instanceof Error && error.message.includes('overloaded')) {
      return NextResponse.json(
        { error: 'api_overloaded', message: 'AI đang bận, vui lòng thử lại sau vài giây.' },
        { status: 503 }
      )
    }

    return NextResponse.json(
      { error: 'server_error', message: 'Đã có lỗi xảy ra. Vui lòng thử lại.' },
      { status: 500 }
    )
  }
}

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Zap, History, Crown, ArrowLeft, Shield, RefreshCw, Star } from 'lucide-react'
import { PricingCard } from '@/components/PricingCard'
import { CreditBadge } from '@/components/CreditBadge'

export default async function UpgradePage() {
  const supabase = createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const isPro = profile?.plan === 'pro'

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Navbar */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#1D9E75] rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-[#0F172A]">Shopee AI</span>
          </Link>

          <nav className="hidden sm:flex items-center gap-1">
            <Link href="/dashboard" className="px-3 py-1.5 text-sm font-medium text-[#64748B] hover:bg-gray-100 rounded-lg transition-colors">
              Tạo mô tả
            </Link>
            <Link href="/dashboard/history" className="px-3 py-1.5 text-sm font-medium text-[#64748B] hover:bg-gray-100 rounded-lg flex items-center gap-1.5 transition-colors">
              <History className="w-3.5 h-3.5" />
              Lịch sử
            </Link>
            <Link href="/dashboard/upgrade" className="px-3 py-1.5 text-sm font-medium text-[#1D9E75] bg-[#E1F5EE] rounded-lg flex items-center gap-1.5">
              <Crown className="w-3.5 h-3.5" />
              Nâng cấp
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <CreditBadge
              plan={profile?.plan || 'free'}
              creditsUsedToday={profile?.credits_used_today || 0}
            />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center gap-3 mb-8">
          <Link
            href="/dashboard"
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-[#64748B]"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-[#0F172A]">Nâng cấp tài khoản</h1>
            <p className="text-[#64748B] text-sm">Chọn gói phù hợp với nhu cầu của bạn</p>
          </div>
        </div>

        {isPro && (
          <div className="mb-6 bg-[#E1F5EE] border border-[#1D9E75]/20 rounded-xl px-5 py-4 flex items-center gap-3">
            <Crown className="w-5 h-5 text-[#1D9E75] flex-shrink-0" />
            <div>
              <p className="font-semibold text-[#0F6E56] text-sm">Bạn đang dùng gói Pro 🎉</p>
              <p className="text-[#0F6E56]/70 text-xs mt-0.5">Cảm ơn bạn đã tin tưởng Shopee AI!</p>
            </div>
          </div>
        )}

        {/* Pricing cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
          <PricingCard plan="free" currentPlan={profile?.plan} userEmail={user.email} />
          <PricingCard plan="pro" currentPlan={profile?.plan} userEmail={user.email} />
        </div>

        {/* Trust signals */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              icon: Shield,
              title: 'Thanh toán an toàn',
              desc: 'Bảo mật bởi Lemon Squeezy & Stripe. Thông tin thẻ không bao giờ qua server chúng tôi.',
            },
            {
              icon: RefreshCw,
              title: 'Huỷ bất cứ lúc nào',
              desc: 'Không có hợp đồng dài hạn. Huỷ subscription trong 1 click từ email xác nhận.',
            },
            {
              icon: Star,
              title: 'Hỗ trợ ưu tiên',
              desc: 'User Pro được hỗ trợ qua email trong 24h. Gửi về: support@shopeeai.com',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="w-9 h-9 bg-[#E1F5EE] rounded-xl flex items-center justify-center mb-3">
                <Icon className="w-5 h-5 text-[#1D9E75]" />
              </div>
              <h3 className="font-semibold text-[#0F172A] text-sm mb-1">{title}</h3>
              <p className="text-[#64748B] text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-[#0F172A] mb-4">Câu hỏi thường gặp</h2>
          <div className="space-y-3">
            {[
              {
                q: 'Tôi có thể thanh toán bằng gì?',
                a: 'Visa, Mastercard, và các ví điện tử quốc tế qua Stripe. Hiện chưa hỗ trợ VNPay/MoMo trực tiếp.',
              },
              {
                q: 'Nâng cấp xong có dùng ngay không?',
                a: 'Có, tài khoản được nâng cấp ngay lập tức sau khi thanh toán thành công.',
              },
              {
                q: 'Huỷ gói thì có mất tiền không?',
                a: 'Không. Khi huỷ, bạn vẫn được dùng Pro đến hết kỳ đã trả. Sau đó tự động về Free.',
              },
              {
                q: 'Có hoàn tiền không?',
                a: 'Có, trong vòng 7 ngày nếu bạn không hài lòng. Liên hệ support@shopeeai.com để được hỗ trợ.',
              },
            ].map(({ q, a }) => (
              <details key={q} className="bg-white rounded-xl border border-gray-100 px-5 py-4 group">
                <summary className="font-medium text-sm text-[#0F172A] cursor-pointer list-none flex items-center justify-between">
                  {q}
                  <span className="text-[#64748B] group-open:rotate-45 transition-transform text-lg leading-none">+</span>
                </summary>
                <p className="text-sm text-[#64748B] mt-3 leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

'use client'

import { Check, Zap, Crown } from 'lucide-react'
import { getCheckoutUrl } from '@/lib/lemonsqueezy'

interface PricingCardProps {
  plan: 'free' | 'pro'
  currentPlan?: string
  userEmail?: string
}

const FREE_FEATURES = [
  '5 lượt tạo mô tả / ngày',
  '1 phiên bản mỗi lần',
  'Lưu lịch sử 7 ngày',
  'Tất cả giọng văn',
  'Tất cả danh mục',
]

const PRO_FEATURES = [
  'Không giới hạn lượt tạo',
  'Tối đa 3 phiên bản / lần',
  'Lưu lịch sử vĩnh viễn',
  'Ưu tiên tốc độ API',
  'Hỗ trợ ưu tiên qua email',
  'Tính năng mới sớm nhất',
]

export function PricingCard({ plan, currentPlan, userEmail }: PricingCardProps) {
  const isCurrent = currentPlan === plan

  if (plan === 'free') {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col">
        <div className="flex items-center gap-2 mb-1">
          <Zap className="w-5 h-5 text-[#64748B]" />
          <span className="font-bold text-lg text-[#0F172A]">Free</span>
          {isCurrent && (
            <span className="ml-auto text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">
              Gói hiện tại
            </span>
          )}
        </div>
        <p className="text-[#64748B] text-sm mb-4">Bắt đầu miễn phí, không cần thẻ</p>

        <div className="mb-6">
          <span className="text-3xl font-bold text-[#0F172A]">$0</span>
          <span className="text-[#64748B] text-sm ml-1">/tháng</span>
        </div>

        <ul className="space-y-2.5 mb-6 flex-1">
          {FREE_FEATURES.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm text-[#0F172A]">
              <Check className="w-4 h-4 text-[#1D9E75] flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>

        <button
          disabled={isCurrent}
          className="w-full py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-[#64748B] disabled:opacity-60 disabled:cursor-default"
        >
          {isCurrent ? 'Gói hiện tại' : 'Bắt đầu miễn phí'}
        </button>
      </div>
    )
  }

  // Pro plan
  const checkoutUrl = typeof window !== 'undefined'
    ? getCheckoutUrl(userEmail)
    : process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <div className="bg-[#0F172A] rounded-2xl border border-[#1D9E75] p-6 flex flex-col relative overflow-hidden">
      {/* Popular badge */}
      <div className="absolute top-0 right-6">
        <div className="bg-[#1D9E75] text-white text-xs font-bold px-3 py-1 rounded-b-lg">
          Phổ biến nhất
        </div>
      </div>

      <div className="flex items-center gap-2 mb-1">
        <Crown className="w-5 h-5 text-[#1D9E75]" />
        <span className="font-bold text-lg text-white">Pro</span>
        {isCurrent && (
          <span className="ml-auto text-xs bg-[#1D9E75] text-white px-2 py-0.5 rounded-full font-medium">
            Đang dùng
          </span>
        )}
      </div>
      <p className="text-gray-400 text-sm mb-4">Không giới hạn, dành cho shop chuyên nghiệp</p>

      <div className="mb-6">
        <span className="text-3xl font-bold text-white">$9</span>
        <span className="text-gray-400 text-sm ml-1">/tháng</span>
        <p className="text-[#1D9E75] text-xs mt-1">≈ 225.000 VND · Huỷ bất cứ lúc nào</p>
      </div>

      <ul className="space-y-2.5 mb-6 flex-1">
        {PRO_FEATURES.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-gray-200">
            <Check className="w-4 h-4 text-[#1D9E75] flex-shrink-0" />
            {feature}
          </li>
        ))}
      </ul>

      {isCurrent ? (
        <button
          disabled
          className="w-full py-2.5 bg-[#1D9E75]/30 text-[#1D9E75] rounded-xl text-sm font-semibold cursor-default"
        >
          ✅ Bạn đang dùng gói này
        </button>
      ) : (
        <a
          href={checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 bg-[#1D9E75] hover:bg-[#0F6E56] text-white rounded-xl text-sm font-semibold text-center transition-colors block"
        >
          🚀 Nâng cấp lên Pro
        </a>
      )}
    </div>
  )
}

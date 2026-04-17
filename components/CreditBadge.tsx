'use client'

import { Zap, Crown } from 'lucide-react'
import Link from 'next/link'

interface CreditBadgeProps {
  plan: string
  creditsUsedToday: number
}

const FREE_LIMIT = 5

export function CreditBadge({ plan, creditsUsedToday }: CreditBadgeProps) {
  if (plan === 'pro') {
    return (
      <div className="flex items-center gap-1.5 bg-[#1D9E75] text-white px-3 py-1.5 rounded-lg text-sm font-semibold">
        <Crown className="w-3.5 h-3.5" />
        Pro
      </div>
    )
  }

  const remaining = Math.max(0, FREE_LIMIT - creditsUsedToday)
  const isLow = remaining <= 1

  return (
    <Link href="/dashboard/upgrade" className="flex items-center gap-1.5 group">
      <div
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
          isLow
            ? 'bg-orange-50 text-orange-600 hover:bg-orange-100'
            : 'bg-[#E1F5EE] text-[#0F6E56] hover:bg-[#c8eee1]'
        }`}
      >
        <Zap className="w-3.5 h-3.5" />
        {remaining}/{FREE_LIMIT} lượt
        {remaining === 0 && <span className="ml-1 text-xs">• Nâng cấp</span>}
      </div>
    </Link>
  )
}

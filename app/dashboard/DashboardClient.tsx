'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { GenerateForm, type FormData } from '@/components/GenerateForm'
import { ResultCard } from '@/components/ResultCard'
import { CreditBadge } from '@/components/CreditBadge'
import { Zap, History, Crown, LogOut, User } from 'lucide-react'

interface DashboardClientProps {
  user: { email: string }
  profile: {
    plan: string
    credits_used_today: number
  }
}

export function DashboardClient({ user, profile }: DashboardClientProps) {
  const router = useRouter()
  const supabase = createClient()

  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [creditsUsed, setCreditsUsed] = useState(profile.credits_used_today || 0)
  const [lastFormData, setLastFormData] = useState<FormData | null>(null)

  const creditsRemaining = Math.max(0, 5 - creditsUsed)

  const handleGenerate = async (formData: FormData) => {
    setLoading(true)
    setError('')
    setLastFormData(formData)

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok) {
        if (data.error === 'out_of_credits') {
          setError(data.message)
          router.push('/dashboard/upgrade')
        } else {
          setError(data.message || 'Đã có lỗi xảy ra. Vui lòng thử lại.')
        }
        return
      }

      setResult(data.result)
      if (profile.plan === 'free') {
        setCreditsUsed((prev) => prev + 1)
      }
    } catch {
      setError('Không thể kết nối. Vui lòng kiểm tra mạng và thử lại.')
    } finally {
      setLoading(false)
    }
  }

  const handleRegenerate = () => {
    if (lastFormData) handleGenerate(lastFormData)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Navbar */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#1D9E75] rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-[#0F172A]">Shopee AI</span>
          </Link>

          {/* Nav links */}
          <nav className="hidden sm:flex items-center gap-1">
            <Link
              href="/dashboard"
              className="px-3 py-1.5 text-sm font-medium text-[#1D9E75] bg-[#E1F5EE] rounded-lg"
            >
              Tạo mô tả
            </Link>
            <Link
              href="/dashboard/history"
              className="px-3 py-1.5 text-sm font-medium text-[#64748B] hover:bg-gray-100 rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <History className="w-3.5 h-3.5" />
              Lịch sử
            </Link>
            <Link
              href="/dashboard/upgrade"
              className="px-3 py-1.5 text-sm font-medium text-[#64748B] hover:bg-gray-100 rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <Crown className="w-3.5 h-3.5" />
              Nâng cấp
            </Link>
          </nav>

          {/* Right */}
          <div className="flex items-center gap-2">
            <CreditBadge plan={profile.plan} creditsUsedToday={creditsUsed} />
            <div className="relative group">
              <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <User className="w-4 h-4 text-[#64748B]" />
              </button>
              {/* Dropdown */}
              <div className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-lg border border-gray-100 py-1 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
                <p className="px-3 py-2 text-xs text-[#64748B] truncate border-b border-gray-100">
                  {user.email}
                </p>
                <button
                  onClick={handleLogout}
                  className="w-full px-3 py-2 text-left text-sm text-red-500 hover:bg-red-50 flex items-center gap-2 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Đăng xuất
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Error toast */}
        {error && (
          <div className="mb-4 bg-red-50 border border-red-100 rounded-xl px-4 py-3 text-red-600 text-sm flex items-center justify-between">
            <span>{error}</span>
            <button onClick={() => setError('')} className="text-red-400 hover:text-red-600 ml-4">✕</button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Form */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-base font-bold text-[#0F172A] mb-4">📝 Thông tin sản phẩm</h2>
            <GenerateForm
              plan={profile.plan}
              creditsRemaining={creditsRemaining}
              onGenerate={handleGenerate}
              loading={loading}
            />
          </div>

          {/* Result */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 min-h-[400px] flex flex-col">
            <h2 className="text-base font-bold text-[#0F172A] mb-4">✨ Mô tả AI</h2>
            <div className="flex-1">
              <ResultCard
                result={result}
                onRegenerate={result ? handleRegenerate : undefined}
                loading={loading}
              />
            </div>
          </div>
        </div>

        {/* Bottom tips */}
        {profile.plan === 'free' && creditsRemaining <= 2 && (
          <div className="mt-4 bg-gradient-to-r from-[#0F172A] to-[#1D9E75] rounded-2xl p-5 flex items-center justify-between">
            <div>
              <p className="text-white font-semibold text-sm">
                {creditsRemaining === 0
                  ? '❌ Bạn đã hết lượt hôm nay'
                  : `⚡ Còn ${creditsRemaining} lượt hôm nay`}
              </p>
              <p className="text-white/70 text-xs mt-0.5">
                Nâng cấp Pro — $9/tháng, không giới hạn lượt tạo
              </p>
            </div>
            <Link
              href="/dashboard/upgrade"
              className="bg-[#F97316] hover:bg-orange-600 text-white text-sm font-bold px-4 py-2 rounded-xl transition-colors flex-shrink-0 ml-4"
            >
              Nâng cấp ngay
            </Link>
          </div>
        )}
      </main>
    </div>
  )
}

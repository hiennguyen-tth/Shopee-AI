import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Zap, History, Crown, ChevronRight, ArrowLeft } from 'lucide-react'
import { formatDate, truncate } from '@/lib/utils'
import { CreditBadge } from '@/components/CreditBadge'

export default async function HistoryPage() {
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

  // Lấy lịch sử, free plan chỉ lấy 7 ngày gần nhất
  const sevenDaysAgo = new Date()
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

  let query = supabase
    .from('generations')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(50)

  if (profile?.plan !== 'pro') {
    query = query.gte('created_at', sevenDaysAgo.toISOString())
  }

  const { data: generations } = await query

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
            <Link href="/dashboard/history" className="px-3 py-1.5 text-sm font-medium text-[#1D9E75] bg-[#E1F5EE] rounded-lg flex items-center gap-1.5">
              <History className="w-3.5 h-3.5" />
              Lịch sử
            </Link>
            <Link href="/dashboard/upgrade" className="px-3 py-1.5 text-sm font-medium text-[#64748B] hover:bg-gray-100 rounded-lg flex items-center gap-1.5 transition-colors">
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

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center gap-3 mb-6">
          <Link
            href="/dashboard"
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-[#64748B]"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-[#0F172A]">Lịch sử tạo mô tả</h1>
            <p className="text-sm text-[#64748B]">
              {profile?.plan === 'pro' ? 'Lịch sử vĩnh viễn' : 'Lịch sử 7 ngày gần nhất (Free)'}
            </p>
          </div>
        </div>

        {/* Free plan upgrade prompt */}
        {profile?.plan !== 'pro' && (
          <div className="mb-4 bg-[#E1F5EE] border border-[#1D9E75]/20 rounded-xl px-4 py-3 flex items-center justify-between">
            <p className="text-sm text-[#0F6E56]">
              ⚡ Nâng cấp Pro để xem lịch sử vĩnh viễn
            </p>
            <Link
              href="/dashboard/upgrade"
              className="text-sm font-semibold text-[#1D9E75] hover:underline flex-shrink-0 ml-4"
            >
              Nâng cấp →
            </Link>
          </div>
        )}

        {/* Generations list */}
        {!generations || generations.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
            <div className="text-4xl mb-3">📋</div>
            <h3 className="font-semibold text-[#0F172A] mb-1">Chưa có mô tả nào</h3>
            <p className="text-[#64748B] text-sm mb-4">
              Hãy tạo mô tả đầu tiên của bạn nhé!
            </p>
            <Link
              href="/dashboard"
              className="inline-block bg-[#1D9E75] text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-[#0F6E56] transition-colors"
            >
              Tạo mô tả ngay
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {generations.map((gen) => (
              <HistoryItem key={gen.id} generation={gen} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

function HistoryItem({ generation }: { generation: Record<string, unknown> }) {
  return (
    <details className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <summary className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-gray-50 transition-colors list-none">
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-[#0F172A] text-sm truncate">
            {generation.product_name as string}
          </p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-[#64748B]">
              {generation.category as string} · {generation.tone as string}
            </span>
            <span className="text-xs text-[#64748B]">·</span>
            <span className="text-xs text-[#64748B]">
              {formatDate(generation.created_at as string)}
            </span>
          </div>
          <p className="text-xs text-[#64748B] mt-1 line-clamp-2">
            {truncate(generation.result as string, 120)}
          </p>
        </div>
        <ChevronRight className="w-4 h-4 text-[#64748B] flex-shrink-0 ml-3 group-open:rotate-90 transition-transform" />
      </summary>

      <div className="px-5 pb-4 border-t border-gray-100">
        <pre className="whitespace-pre-wrap text-sm text-[#0F172A] font-sans leading-relaxed mt-3 bg-[#F8FAFC] rounded-xl p-4 max-h-80 overflow-y-auto">
          {generation.result as string}
        </pre>
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => navigator.clipboard.writeText(generation.result as string)}
            className="flex-1 py-2 bg-[#E1F5EE] text-[#0F6E56] text-sm font-semibold rounded-xl hover:bg-[#c8eee1] transition-colors"
          >
            📋 Sao chép
          </button>
          <Link
            href={`/dashboard?reuse=${generation.id}`}
            className="flex-1 py-2 bg-gray-100 text-[#64748B] text-sm font-semibold rounded-xl hover:bg-gray-200 transition-colors text-center"
          >
            🔄 Dùng lại form
          </Link>
        </div>
      </div>
    </details>
  )
}

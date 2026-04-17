import Link from 'next/link'
import { Zap, CheckCircle, Clock, TrendingUp, Star, ArrowRight, Sparkles } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* ============ NAVBAR ============ */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#1D9E75] rounded-lg flex items-center justify-center">
              <Zap className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="font-bold text-[#0F172A]">Shopee AI</span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/auth/login"
              className="px-4 py-2 text-sm font-medium text-[#64748B] hover:text-[#0F172A] transition-colors"
            >
              Đăng nhập
            </Link>
            <Link
              href="/auth/register"
              className="px-4 py-2 bg-[#1D9E75] hover:bg-[#0F6E56] text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Dùng miễn phí
            </Link>
          </div>
        </div>
      </header>

      {/* ============ HERO ============ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-16 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#E1F5EE] text-[#0F6E56] text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          Powered by Claude AI · Miễn phí 5 lượt/ngày
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F172A] leading-tight mb-6 text-balance">
          Viết mô tả Shopee{' '}
          <span className="text-[#1D9E75]">chuẩn SEO</span>
          <br />
          trong{' '}
          <span className="relative inline-block">
            10 giây
            <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 8" fill="none">
              <path d="M0 6 Q100 0 200 6" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-[#64748B] max-w-2xl mx-auto mb-8 text-balance">
          Nhập thông tin sản phẩm, AI sẽ tạo mô tả hấp dẫn, đúng giọng, có từ khoá SEO — giúp tăng tỷ lệ chuyển đổi trên Shopee.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/auth/register"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1D9E75] hover:bg-[#0F6E56] text-white font-bold text-base rounded-2xl transition-all shadow-lg shadow-[#1D9E75]/20 hover:shadow-xl"
          >
            🚀 Bắt đầu miễn phí
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/auth/login"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-gray-50 text-[#0F172A] font-semibold text-base rounded-2xl border border-gray-200 transition-all"
          >
            Đăng nhập
          </Link>
        </div>

        <p className="text-xs text-[#64748B] mt-4">
          Không cần thẻ tín dụng · 5 lượt miễn phí mỗi ngày · Hủy bất kỳ lúc nào
        </p>
      </section>

      {/* ============ DEMO PREVIEW ============ */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden">
          {/* Browser bar */}
          <div className="bg-gray-100 px-4 py-3 flex items-center gap-2 border-b border-gray-200">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="flex-1 bg-white rounded-lg px-3 py-1 text-xs text-[#64748B] text-center border border-gray-200">
              shopeeai.com/dashboard
            </div>
          </div>

          {/* Mock dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Form side */}
            <div className="p-6 border-r border-gray-100">
              <p className="text-xs font-semibold text-[#64748B] mb-4 uppercase tracking-wide">📝 Thông tin sản phẩm</p>
              <div className="space-y-3">
                {[
                  { label: 'Tên sản phẩm', value: 'Áo thun nam basic oversize cotton' },
                  { label: 'Danh mục', value: 'Thời trang nam' },
                  { label: 'Đặc điểm', value: 'cotton 100%, thoáng mát, form rộng, 6 màu' },
                  { label: 'Giá bán', value: '150.000 VND' },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <p className="text-xs text-[#64748B] mb-1">{label}</p>
                    <div className="bg-[#F8FAFC] rounded-lg px-3 py-2 text-sm text-[#0F172A] border border-gray-200">
                      {value}
                    </div>
                  </div>
                ))}
                <div className="pt-1">
                  <div className="w-full py-2.5 bg-[#1D9E75] text-white text-sm font-bold rounded-xl text-center">
                    🚀 Tạo mô tả ngay
                  </div>
                </div>
              </div>
            </div>

            {/* Result side */}
            <div className="p-6 bg-[#F8FAFC]">
              <p className="text-xs font-semibold text-[#64748B] mb-4 uppercase tracking-wide">✨ Mô tả AI (10 giây)</p>
              <div className="bg-white rounded-xl border border-gray-200 p-4 text-xs text-[#0F172A] leading-relaxed space-y-2">
                <p className="font-bold text-sm">👕 ÁO THUN NAM OVERSIZE COTTON 100% — THOÁNG MÁT CẢ NGÀY HÈ</p>
                <p>Đang tìm chiếc áo vừa mát vừa chill? Áo thun oversize cotton thuần này sẽ là người bạn đồng hành hoàn hảo. Form rộng thoải mái, phù hợp mọi vóc dáng.</p>
                <p>✅ Cotton 100% cao cấp, thấm hút mồ hôi tốt</p>
                <p>✅ Form oversize trendy, mix đồ cực dễ</p>
                <p>✅ 6 màu đa dạng, từ basic đến pastel</p>
                <p>✅ Không nhăn, không xù sau nhiều lần giặt</p>
                <p className="text-[#F97316] font-semibold">🛒 Thêm vào giỏ ngay — Chỉ 150k cho phong cách mỗi ngày!</p>
              </div>
              <div className="mt-3 flex gap-2">
                <button className="flex-1 py-2 bg-[#E1F5EE] text-[#0F6E56] text-xs font-semibold rounded-lg">
                  📋 Sao chép
                </button>
                <button className="flex-1 py-2 bg-gray-100 text-[#64748B] text-xs font-semibold rounded-lg">
                  🔄 Tạo lại
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#0F172A] mb-3">Tại sao chọn Shopee AI?</h2>
          <p className="text-[#64748B]">Được thiết kế riêng cho chủ shop Shopee Việt Nam</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: Clock,
              color: '#E1F5EE',
              iconColor: '#1D9E75',
              title: '10 giây thay vì 30 phút',
              desc: 'AI tạo mô tả hoàn chỉnh trong vài giây. Tiết kiệm hàng giờ mỗi ngày cho những việc quan trọng hơn.',
            },
            {
              icon: TrendingUp,
              color: '#FEF3C7',
              iconColor: '#D97706',
              title: 'Chuẩn SEO Shopee',
              desc: 'Tự động chèn từ khoá, format đúng chuẩn Shopee. Giúp sản phẩm hiển thị cao hơn trong kết quả tìm kiếm.',
            },
            {
              icon: Star,
              color: '#EDE9FE',
              iconColor: '#7C3AED',
              title: 'Nhiều phong cách viết',
              desc: 'Chuyên nghiệp, thân thiện, năng động, sang trọng — 4 giọng văn phù hợp mọi loại sản phẩm.',
            },
          ].map(({ icon: Icon, color, iconColor, title, desc }) => (
            <div
              key={title}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                style={{ backgroundColor: color }}
              >
                <Icon className="w-6 h-6" style={{ color: iconColor }} />
              </div>
              <h3 className="font-bold text-[#0F172A] mb-2">{title}</h3>
              <p className="text-[#64748B] text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ SOCIAL PROOF ============ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-[#0F172A] rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {[
              { num: '10 giây', label: 'Thời gian tạo 1 mô tả' },
              { num: '5 lượt', label: 'Miễn phí mỗi ngày' },
              { num: '$9/tháng', label: 'Dùng không giới hạn' },
            ].map(({ num, label }) => (
              <div key={label}>
                <p className="text-3xl font-bold text-white mb-1">{num}</p>
                <p className="text-gray-400 text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PRICING ============ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16" id="pricing">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#0F172A] mb-3">Bảng giá đơn giản</h2>
          <p className="text-[#64748B]">Bắt đầu miễn phí, nâng cấp khi cần</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* Free */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <p className="font-bold text-lg text-[#0F172A] mb-1">Free</p>
            <p className="text-3xl font-bold text-[#0F172A] mb-4">$0<span className="text-sm font-normal text-[#64748B]">/tháng</span></p>
            {['5 lượt/ngày', '1 phiên bản/lần', 'Lịch sử 7 ngày'].map((f) => (
              <div key={f} className="flex items-center gap-2 text-sm text-[#0F172A] mb-2">
                <CheckCircle className="w-4 h-4 text-[#1D9E75]" />
                {f}
              </div>
            ))}
            <Link href="/auth/register" className="mt-4 w-full py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-[#64748B] hover:bg-gray-50 transition-colors text-center block">
              Bắt đầu miễn phí
            </Link>
          </div>

          {/* Pro */}
          <div className="bg-[#0F172A] rounded-2xl border border-[#1D9E75] p-6 relative">
            <div className="absolute top-0 right-5 bg-[#1D9E75] text-white text-xs font-bold px-3 py-1 rounded-b-lg">
              Phổ biến
            </div>
            <p className="font-bold text-lg text-white mb-1">Pro</p>
            <p className="text-3xl font-bold text-white mb-4">$9<span className="text-sm font-normal text-gray-400">/tháng</span></p>
            {['Không giới hạn lượt', '3 phiên bản/lần', 'Lịch sử vĩnh viễn', 'Hỗ trợ ưu tiên'].map((f) => (
              <div key={f} className="flex items-center gap-2 text-sm text-gray-200 mb-2">
                <CheckCircle className="w-4 h-4 text-[#1D9E75]" />
                {f}
              </div>
            ))}
            <Link href="/auth/register" className="mt-4 w-full py-2.5 bg-[#1D9E75] hover:bg-[#0F6E56] rounded-xl text-sm font-semibold text-white transition-colors text-center block">
              🚀 Nâng cấp Pro
            </Link>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-gradient-to-br from-[#1D9E75] to-[#0F6E56] rounded-3xl p-10 sm:p-16 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Sẵn sàng tiết kiệm hàng giờ mỗi ngày?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Tham gia cùng hàng trăm chủ shop đang dùng AI để bán hàng hiệu quả hơn.
          </p>
          <Link
            href="/auth/register"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#1D9E75] font-bold text-lg rounded-2xl hover:bg-gray-50 transition-all shadow-xl"
          >
            Bắt đầu miễn phí ngay
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-white/60 text-sm mt-4">Không cần thẻ tín dụng · Miễn phí 5 lượt/ngày</p>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#1D9E75] rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-[#0F172A] text-sm">Shopee AI</span>
          </div>
          <p className="text-xs text-[#64748B]">
            © {new Date().getFullYear()} Shopee AI. Không liên kết chính thức với Shopee.
          </p>
          <div className="flex gap-4 text-xs text-[#64748B]">
            <a href="#" className="hover:text-[#0F172A] transition-colors">Điều khoản</a>
            <a href="#" className="hover:text-[#0F172A] transition-colors">Bảo mật</a>
            <a href="mailto:support@shopeeai.com" className="hover:text-[#0F172A] transition-colors">Liên hệ</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { Button } from './ui/Button'
import { Rocket, X, Plus } from 'lucide-react'

const CATEGORIES = [
  'Thời trang nam', 'Thời trang nữ', 'Thời trang trẻ em',
  'Điện tử - Công nghệ', 'Nhà cửa - Đời sống', 'Sức khỏe - Làm đẹp',
  'Thể thao - Dã ngoại', 'Túi xách - Ví', 'Giày dép',
  'Đồng hồ - Trang sức', 'Mẹ & Bé', 'Thực phẩm - Đồ uống',
  'Sách - Văn phòng phẩm', 'Thú cưng', 'Khác',
]

const TONES = [
  { value: 'chuyên nghiệp', label: '💼 Chuyên nghiệp', desc: 'Trang trọng, đáng tin cậy' },
  { value: 'thân thiện', label: '😊 Thân thiện', desc: 'Gần gũi, dễ mến' },
  { value: 'năng động', label: '⚡ Năng động', desc: 'Trẻ trung, sôi nổi' },
  { value: 'sang trọng', label: '✨ Sang trọng', desc: 'Cao cấp, tinh tế' },
]

export interface FormData {
  productName: string
  category: string
  features: string
  price: string
  keywords: string[]
  tone: string
  count: number
}

interface GenerateFormProps {
  plan: string
  creditsRemaining: number
  onGenerate: (data: FormData) => Promise<void>
  loading: boolean
}

export function GenerateForm({ plan, creditsRemaining, onGenerate, loading }: GenerateFormProps) {
  const [productName, setProductName] = useState('')
  const [category, setCategory] = useState('')
  const [features, setFeatures] = useState('')
  const [price, setPrice] = useState('')
  const [keywords, setKeywords] = useState<string[]>([])
  const [keywordInput, setKeywordInput] = useState('')
  const [tone, setTone] = useState('chuyên nghiệp')
  const [count, setCount] = useState(1)

  const maxCount = plan === 'pro' ? 3 : 1
  const canGenerate = plan === 'pro' || creditsRemaining > 0

  const addKeyword = () => {
    const kw = keywordInput.trim()
    if (kw && !keywords.includes(kw) && keywords.length < 8) {
      setKeywords([...keywords, kw])
      setKeywordInput('')
    }
  }

  const removeKeyword = (kw: string) => {
    setKeywords(keywords.filter((k) => k !== kw))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await onGenerate({ productName, category, features, price, keywords, tone, count })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Tên sản phẩm */}
      <div>
        <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
          Tên sản phẩm <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          placeholder="VD: Áo thun nam basic oversize cotton"
          required
          className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1D9E75]/30 focus:border-[#1D9E75] transition-all"
        />
      </div>

      {/* Danh mục */}
      <div>
        <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
          Danh mục <span className="text-red-400">*</span>
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
          className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1D9E75]/30 focus:border-[#1D9E75] transition-all bg-white"
        >
          <option value="">Chọn danh mục...</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Đặc điểm */}
      <div>
        <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
          Đặc điểm nổi bật <span className="text-red-400">*</span>
        </label>
        <textarea
          value={features}
          onChange={(e) => setFeatures(e.target.value)}
          placeholder="VD: cotton 100%, thoáng mát, form rộng, không nhăn, màu sắc đa dạng"
          required
          rows={3}
          className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1D9E75]/30 focus:border-[#1D9E75] transition-all resize-none"
        />
      </div>

      {/* Giá bán */}
      <div>
        <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
          Giá bán (VND) <span className="text-[#64748B] font-normal text-xs">— tuỳ chọn</span>
        </label>
        <input
          type="text"
          value={price}
          onChange={(e) => setPrice(e.target.value.replace(/\D/g, ''))}
          placeholder="VD: 150000"
          className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1D9E75]/30 focus:border-[#1D9E75] transition-all"
        />
      </div>

      {/* Keywords */}
      <div>
        <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
          Từ khoá SEO <span className="text-[#64748B] font-normal text-xs">— tuỳ chọn (tối đa 8)</span>
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={keywordInput}
            onChange={(e) => setKeywordInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addKeyword() } }}
            placeholder="Nhập từ khoá và Enter"
            className="flex-1 px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1D9E75]/30 focus:border-[#1D9E75] transition-all"
          />
          <button
            type="button"
            onClick={addKeyword}
            className="p-2.5 bg-[#E1F5EE] text-[#1D9E75] rounded-xl hover:bg-[#c8eee1] transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        {keywords.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {keywords.map((kw) => (
              <span
                key={kw}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#E1F5EE] text-[#0F6E56] text-xs rounded-full"
              >
                {kw}
                <button type="button" onClick={() => removeKeyword(kw)} className="hover:text-red-500">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Giọng văn */}
      <div>
        <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
          Giọng văn <span className="text-red-400">*</span>
        </label>
        <div className="grid grid-cols-2 gap-2">
          {TONES.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setTone(t.value)}
              className={`flex flex-col items-start p-3 rounded-xl border text-left transition-all ${
                tone === t.value
                  ? 'border-[#1D9E75] bg-[#E1F5EE] ring-1 ring-[#1D9E75]'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <span className="text-sm font-medium">{t.label}</span>
              <span className="text-xs text-[#64748B] mt-0.5">{t.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Số phiên bản */}
      <div>
        <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
          Số phiên bản
          {plan === 'free' && (
            <span className="ml-2 text-xs text-[#64748B] font-normal">
              (Free: tối đa 1 · <a href="/dashboard/upgrade" className="text-[#1D9E75]">Nâng cấp Pro</a> để tạo 3)
            </span>
          )}
        </label>
        <div className="flex gap-2">
          {[1, 2, 3].map((n) => (
            <button
              key={n}
              type="button"
              disabled={n > maxCount}
              onClick={() => setCount(n)}
              className={`flex-1 py-2 rounded-xl border text-sm font-medium transition-all ${
                count === n
                  ? 'border-[#1D9E75] bg-[#E1F5EE] text-[#0F6E56]'
                  : n > maxCount
                  ? 'border-gray-200 text-gray-300 cursor-not-allowed bg-gray-50'
                  : 'border-gray-200 hover:border-gray-300 text-[#64748B]'
              }`}
            >
              {n} {n === 1 ? 'phiên bản' : 'phiên bản'}
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      {!canGenerate && (
        <div className="bg-orange-50 border border-orange-100 rounded-xl px-4 py-3 text-sm text-orange-700">
          Bạn đã hết lượt hôm nay.{' '}
          <a href="/dashboard/upgrade" className="font-semibold underline">
            Nâng cấp Pro
          </a>{' '}
          để dùng không giới hạn!
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        loading={loading}
        disabled={!canGenerate}
        className="w-full"
      >
        <Rocket className="w-4 h-4" />
        {loading ? 'Đang tạo mô tả...' : '🚀 Tạo mô tả ngay'}
      </Button>
    </form>
  )
}

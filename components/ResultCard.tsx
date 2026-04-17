'use client'

import { useState } from 'react'
import { Copy, Check, RefreshCw, Sparkles } from 'lucide-react'
import { Button } from './ui/Button'

interface ResultCardProps {
  result: string
  onRegenerate?: () => void
  loading?: boolean
}

export function ResultCard({ result, onRegenerate, loading }: ResultCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!result && !loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center py-16 px-6">
        <div className="w-16 h-16 bg-[#E1F5EE] rounded-2xl flex items-center justify-center mb-4">
          <Sparkles className="w-8 h-8 text-[#1D9E75]" />
        </div>
        <h3 className="text-[#0F172A] font-semibold mb-2">Mô tả AI sẽ hiện ở đây</h3>
        <p className="text-[#64748B] text-sm max-w-xs">
          Điền thông tin sản phẩm bên trái và nhấn <strong>Tạo mô tả ngay</strong> để bắt đầu.
        </p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center py-16 px-6">
        <div className="w-16 h-16 bg-[#E1F5EE] rounded-2xl flex items-center justify-center mb-4 animate-pulse">
          <Sparkles className="w-8 h-8 text-[#1D9E75]" />
        </div>
        <h3 className="text-[#0F172A] font-semibold mb-2">AI đang viết mô tả...</h3>
        <p className="text-[#64748B] text-sm">Thường mất 5–10 giây</p>
        <div className="flex gap-1 mt-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-[#1D9E75] rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[#1D9E75] rounded-md flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-sm font-semibold text-[#0F172A]">Mô tả đã tạo</span>
        </div>
        <div className="flex gap-2">
          {onRegenerate && (
            <Button variant="outline" size="sm" onClick={onRegenerate} disabled={loading}>
              <RefreshCw className="w-3.5 h-3.5" />
              Tạo lại
            </Button>
          )}
          <Button variant="secondary" size="sm" onClick={handleCopy}>
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Đã sao chép!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Sao chép
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Result text */}
      <div className="flex-1 bg-[#F8FAFC] rounded-xl p-4 overflow-y-auto">
        <pre className="whitespace-pre-wrap text-sm text-[#0F172A] font-sans leading-relaxed">
          {result}
        </pre>
      </div>

      {/* Copy full */}
      <button
        onClick={handleCopy}
        className={`mt-3 w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${
          copied
            ? 'bg-[#1D9E75] text-white'
            : 'bg-[#E1F5EE] text-[#0F6E56] hover:bg-[#c8eee1]'
        }`}
      >
        {copied ? '✅ Đã sao chép vào clipboard!' : '📋 Sao chép toàn bộ'}
      </button>
    </div>
  )
}

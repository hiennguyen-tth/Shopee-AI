import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Kiểm tra xem đã qua ngày mới chưa (để reset credits)
export function isNewDay(resetAt: string | Date): boolean {
  const reset = new Date(resetAt)
  const now = new Date()

  return (
    now.getFullYear() !== reset.getFullYear() ||
    now.getMonth() !== reset.getMonth() ||
    now.getDate() !== reset.getDate()
  )
}

// Format số credits hiển thị
export function formatCredits(used: number, plan: string): string {
  if (plan === 'pro') return '∞'
  return `${Math.max(0, 5 - used)}/5`
}

// Format ngày giờ tiếng Việt
export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// Cắt text preview
export function truncate(text: string, maxLength = 100): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

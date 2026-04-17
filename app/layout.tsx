import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'vietnamese'] })

export const metadata: Metadata = {
  title: 'Shopee AI — Tạo mô tả sản phẩm bằng AI trong 10 giây',
  description:
    'Công cụ AI giúp chủ shop Shopee viết mô tả sản phẩm chuẩn SEO, hấp dẫn người mua — nhanh gấp 100 lần viết tay.',
  keywords: ['shopee', 'mô tả sản phẩm', 'AI', 'SEO', 'bán hàng online'],
  openGraph: {
    title: 'Shopee AI — Tạo mô tả sản phẩm bằng AI',
    description: 'Viết mô tả Shopee chuẩn SEO trong 10 giây với AI',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className={`${inter.className} bg-[#F8FAFC] text-[#0F172A] antialiased`}>
        {children}
      </body>
    </html>
  )
}

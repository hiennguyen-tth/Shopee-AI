# Shopee AI — Tạo Mô Tả Sản Phẩm Tự Động Bằng AI

> **AI-powered product description generator for Shopee sellers in Vietnam**  
> Tạo mô tả sản phẩm chuyên nghiệp, chuẩn SEO Shopee chỉ trong vài giây — không cần copywriter.

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%2B%20DB-green?logo=supabase)](https://supabase.com)
[![Claude AI](https://img.shields.io/badge/Claude-Haiku-orange?logo=anthropic)](https://anthropic.com)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://vercel.com)

---

## Tính năng nổi bật

- **Tạo mô tả sản phẩm Shopee bằng AI** — Claude Haiku tạo nội dung tiếng Việt chuẩn Shopee: tiêu đề có caps & emoji, hook mở đầu, danh sách tính năng (✅), CTA thúc đẩy mua hàng
- **Nhiều giọng văn** — Chuyên nghiệp, thân thiện, năng động, sang trọng
- **Tối ưu SEO Shopee** — Tích hợp từ khoá vào nội dung tự nhiên, tăng thứ hạng tìm kiếm
- **Hệ thống credit** — Free: 5 mô tả/ngày | Pro: không giới hạn + 3 biến thể/lần
- **Lịch sử tạo mô tả** — Xem lại và tái sử dụng nội dung đã tạo
- **Đăng nhập Google OAuth** — Xác thực nhanh, bảo mật qua Supabase Auth
- **Thanh toán tự động** — Tích hợp Lemon Squeezy, tự nâng/hạ cấp subscription

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router, Server Components) |
| Language | TypeScript 5 (strict mode) |
| AI Engine | Anthropic Claude Haiku via `@anthropic-ai/sdk` |
| Database & Auth | Supabase (PostgreSQL + Row Level Security) |
| Payments | Lemon Squeezy (subscription webhooks) |
| Styling | Tailwind CSS |
| Deployment | Vercel |

---

## Cấu trúc dự án

```
shopee-ai/
├── app/
│   ├── page.tsx                    # Landing page — hero, features, pricing
│   ├── layout.tsx                  # Root layout với metadata SEO
│   ├── auth/
│   │   ├── login/page.tsx          # Đăng nhập Email/Google
│   │   ├── register/page.tsx       # Đăng ký tài khoản
│   │   └── callback/route.ts       # OAuth callback handler
│   ├── dashboard/
│   │   ├── page.tsx                # Server Component — fetch user & profile
│   │   ├── DashboardClient.tsx     # Client Component — form & kết quả
│   │   ├── history/page.tsx        # Lịch sử tạo mô tả
│   │   └── upgrade/page.tsx        # Trang nâng cấp Pro
│   └── api/
│       ├── generate/route.ts       # POST — gọi Claude tạo mô tả, trừ credit
│       └── webhook/route.ts        # POST — Lemon Squeezy subscription events
├── components/
│   ├── GenerateForm.tsx            # Form nhập: tên SP, danh mục, tính năng, giá, giọng văn
│   ├── ResultCard.tsx              # Hiển thị mô tả đã tạo + copy button
│   ├── CreditBadge.tsx             # Badge số lượt còn lại trong ngày
│   ├── PricingCard.tsx             # Card free/pro với feature list
│   └── ui/                         # Button, Badge, Card headless components
├── lib/
│   ├── claude.ts                   # Claude API wrapper — prompt tiếng Việt Shopee
│   ├── supabase/
│   │   ├── client.ts               # Browser Supabase client
│   │   └── server.ts               # Server Supabase + service role client
│   ├── lemonsqueezy.ts             # Webhook signature verification (HMAC-SHA256)
│   └── utils.ts                    # Helper utilities
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql  # Schema: profiles, generations + RLS policies
├── middleware.ts                   # Auth guard: bảo vệ /dashboard, /api/generate
└── SETUP.md                        # Hướng dẫn setup chi tiết
```

---

## Luồng hoạt động

```
Đăng ký → profiles record (free plan, 5 credits/ngày)
    ↓
Dashboard → Nhập: tên sản phẩm, danh mục, tính năng, giá, từ khoá, giọng văn
    ↓
POST /api/generate → Kiểm tra auth + credits → Gọi Claude API
    ↓
Claude tạo mô tả tiếng Việt (1–3 biến thể) → Lưu DB → Trả về UI
    ↓
(Hết credits) → Upgrade Pro → Lemon Squeezy checkout
    ↓
Webhook /api/webhook → Cập nhật plan: free ↔ pro
```

---

## Bắt đầu (Local Development)

### Yêu cầu

- Node.js 18+
- Tài khoản [Supabase](https://supabase.com) (free)
- API Key [Anthropic](https://console.anthropic.com) (Claude)
- Tài khoản [Lemon Squeezy](https://app.lemonsqueezy.com) (tuỳ chọn — bỏ qua để test free plan)

### Cài đặt

```bash
# 1. Clone & cài dependencies
git clone <repo-url>
cd shopee-ai
npm install

# 2. Tạo file env
cp .env.local.example .env.local
```

Điền các biến vào `.env.local`:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# Anthropic Claude
ANTHROPIC_API_KEY=sk-ant-...

# Lemon Squeezy (tuỳ chọn)
LEMONSQUEEZY_API_KEY=...
LEMONSQUEEZY_WEBHOOK_SECRET=...
NEXT_PUBLIC_LS_CHECKOUT_URL=https://...
```

```bash
# 3. Chạy SQL migration trên Supabase SQL Editor
#    Copy nội dung: supabase/migrations/001_initial_schema.sql

# 4. Khởi động dev server
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000)

---

## Deploy lên Vercel

```bash
npm i -g vercel
vercel --prod
```

Thêm tất cả biến môi trường vào **Vercel Dashboard → Settings → Environment Variables**.

> Cập nhật webhook URL trong Lemon Squeezy thành `https://your-domain.vercel.app/api/webhook`

---

## Database Schema

### `profiles`
| Column | Type | Mô tả |
|--------|------|-------|
| `id` | uuid | Linked với Supabase Auth user |
| `plan` | text | `'free'` hoặc `'pro'` |
| `credits_used_today` | int | Reset mỗi ngày (max 5 cho free) |
| `last_credit_reset` | date | Ngày reset credit gần nhất |
| `lemonsqueezy_subscription_id` | text | ID subscription Lemon Squeezy |

### `generations`
| Column | Type | Mô tả |
|--------|------|-------|
| `id` | uuid | Primary key |
| `user_id` | uuid | FK → profiles |
| `product_name` | text | Tên sản phẩm nhập vào |
| `category` | text | Danh mục Shopee |
| `output` | text | Mô tả AI đã tạo |
| `created_at` | timestamp | Thời gian tạo |

---

## Plans & Giới hạn

| Tính năng | Free | Pro ($9/tháng) |
|-----------|------|----------------|
| Mô tả/ngày | 5 | Không giới hạn |
| Biến thể/lần | 1 | 3 |
| Lịch sử | ✅ | ✅ |
| Tất cả giọng văn | ✅ | ✅ |
| Hỗ trợ | Community | Priority |

---

## Scripts

```bash
npm run dev      # Dev server (http://localhost:3000)
npm run build    # Production build
npm run start    # Chạy production build
npm run lint     # Kiểm tra ESLint
```

---

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

---

## License

MIT — Free to use, modify, and distribute.

---

*Shopee AI giúp hàng nghìn người bán Shopee Việt Nam tiết kiệm thời gian viết mô tả sản phẩm và tăng doanh số với nội dung AI tối ưu SEO.*

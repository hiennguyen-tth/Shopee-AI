# 🚀 Shopee AI — Hướng dẫn setup từ đầu

## Bước 1: Cài dependencies

```bash
npm install
```

---

## Bước 2: Tạo Supabase project

1. Vào https://supabase.com → **New Project**
2. Điền tên project, password database, chọn region `Southeast Asia`
3. Vào **Project Settings → API**, copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role key` → `SUPABASE_SERVICE_ROLE_KEY`

4. Vào **SQL Editor**, paste toàn bộ nội dung file `supabase/migrations/001_initial_schema.sql` và nhấn **Run**

5. (Tuỳ chọn) Bật Google Auth: **Authentication → Providers → Google** → điền Client ID & Secret từ Google Cloud Console

---

## Bước 3: Lấy Anthropic API Key

1. Vào https://console.anthropic.com → **API Keys → Create Key**
2. Copy key → `ANTHROPIC_API_KEY`

---

## Bước 4: Setup Lemon Squeezy

1. Đăng ký tại https://app.lemonsqueezy.com
2. Tạo **Store** → Tạo **Product** → chọn **Subscription** → $9/month
3. Vào product → copy **Checkout URL** → `NEXT_PUBLIC_LS_CHECKOUT_URL`
4. **Settings → API** → copy API Key → `LEMONSQUEEZY_API_KEY`
5. **Settings → Webhooks → Add webhook**:
   - URL: `https://your-domain.vercel.app/api/webhook`
   - Events: `subscription_created`, `subscription_cancelled`, `subscription_expired`, `subscription_resumed`
   - Copy **Signing Secret** → `LEMONSQUEEZY_WEBHOOK_SECRET`

---

## Bước 5: Tạo file .env.local

```bash
cp .env.local.example .env.local
```

Điền đầy đủ các giá trị vào `.env.local`

---

## Bước 6: Chạy local

```bash
npm run dev
```

Mở http://localhost:3000

---

## Bước 7: Deploy lên Vercel

```bash
# Cài Vercel CLI (nếu chưa có)
npm i -g vercel

# Deploy
vercel --prod
```

Sau đó vào **Vercel Dashboard → Project → Settings → Environment Variables** và thêm tất cả các biến từ `.env.local`.

---

## Checklist trước khi launch

- [ ] Supabase: Chạy SQL migrations
- [ ] Supabase: Test đăng ký user → kiểm tra bảng `profiles` tự tạo record
- [ ] Claude API: Test gọi API generate
- [ ] Lemon Squeezy: Test checkout flow
- [ ] Lemon Squeezy: Test webhook nhận event
- [ ] Vercel: Deploy production
- [ ] Vercel: Kiểm tra tất cả env vars đã được set
- [ ] Test full flow: đăng ký → tạo 5 mô tả → hết credits → mua Pro → dùng unlimited

---

## Cấu trúc dự án

```
/app
  /page.tsx                  ← Landing page
  /auth
    /login/page.tsx          ← Đăng nhập
    /register/page.tsx       ← Đăng ký
    /callback/route.ts       ← OAuth callback
  /dashboard
    /page.tsx                ← Dashboard chính (Server Component)
    /DashboardClient.tsx     ← Dashboard UI (Client Component)
    /history/page.tsx        ← Lịch sử
    /upgrade/page.tsx        ← Pricing
  /api
    /generate/route.ts       ← API tạo mô tả (gọi Claude)
    /webhook/route.ts        ← Lemon Squeezy webhook

/components
  /ui/Button.tsx             ← Button component
  /ui/Badge.tsx              ← Badge component
  /ui/Card.tsx               ← Card component
  /GenerateForm.tsx          ← Form nhập liệu
  /ResultCard.tsx            ← Hiển thị kết quả
  /CreditBadge.tsx           ← Hiển thị credits còn lại
  /PricingCard.tsx           ← Pricing cards

/lib
  /supabase/client.ts        ← Supabase browser client
  /supabase/server.ts        ← Supabase server client + service role
  /claude.ts                 ← Claude API wrapper
  /lemonsqueezy.ts           ← Webhook verification
  /utils.ts                  ← Helper functions

/supabase
  /migrations/001_initial_schema.sql  ← Database schema
```

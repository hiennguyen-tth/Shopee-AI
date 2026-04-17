import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
})

export interface GenerateInput {
  productName: string
  category: string
  features: string
  price?: string
  keywords: string[]
  tone: string
  count: number
}

export async function generateDescription(input: GenerateInput): Promise<string> {
  const { productName, category, features, price, keywords, tone, count } = input

  const prompt = `Bạn là chuyên gia viết mô tả sản phẩm Shopee giúp tăng tỷ lệ chuyển đổi.

Thông tin sản phẩm:
- Tên: ${productName}
- Danh mục: ${category}
- Đặc điểm: ${features}${price ? `\n- Giá: ${price} VND` : ''}${keywords.length ? `\n- Từ khoá SEO cần có: ${keywords.join(', ')}` : ''}
- Giọng văn: ${tone}

Yêu cầu: Tạo ${count} phiên bản mô tả${count > 1 ? ' (đánh số từng phiên bản)' : ''}.

Mỗi mô tả gồm:
1. Tiêu đề sản phẩm hấp dẫn (dùng CAPSLOCK hoặc emoji phù hợp)
2. Đoạn mở 2-3 câu kéo sự chú ý
3. Danh sách đặc điểm nổi bật (dùng ✅ mỗi dòng)
4. Call-to-action cuối thúc đẩy mua ngay

Viết tiếng Việt tự nhiên, phù hợp người mua Shopee. Không dùng từ ngữ quá hoa mỹ.`

  const message = await anthropic.messages.create({
    model: 'claude-3-5-haiku-20241022',
    max_tokens: 2048,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  })

  const content = message.content[0]
  if (content.type !== 'text') {
    throw new Error('Unexpected response type from Claude API')
  }

  return content.text
}

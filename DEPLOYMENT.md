# ArisTutor - 部署指南

## 🚀 快速部署到生产环境

### 前置要求

1. ✅ 域名已购买：aristutor.ca（GoDaddy）
2. ✅ Supabase项目已创建：`ldaqeniugiyvtyiphmih`
3. ✅ GitHub仓库已创建（推荐）

---

## 步骤 1: 准备环境变量

创建 `.env.production` 文件：

```env
# Supabase配置
VITE_SUPABASE_URL=https://ldaqeniugiyvtyiphmih.supabase.co
VITE_SUPABASE_ANON_KEY=your-production-anon-key

# Stripe配置（支付）
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_your_key

# Daily.co配置（视频通话）
VITE_DAILY_API_KEY=your_daily_api_key
VITE_DAILY_DOMAIN=your_domain.daily.co

# 应用配置
VITE_APP_URL=https://aristutor.ca
VITE_APP_NAME=ArisTutor
```

**重要：** 不要将 `.env.production` 提交到Git仓库！

---

## 步骤 2: 部署到Vercel

### 方法A: 通过Vercel Dashboard（推荐）

1. **访问 [vercel.com](https://vercel.com)** 并登录
2. **点击 "Add New Project"**
3. **导入GitHub仓库**（或直接上传代码）
4. **配置项目设置：**
   - Framework Preset: `Vite`
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

5. **添加环境变量：**
   - 在项目设置中添加所有 `.env.production` 中的变量

6. **部署：**
   - 点击 "Deploy"
   - 等待构建完成（约2-3分钟）

### 方法B: 通过Vercel CLI

```bash
# 安装Vercel CLI
npm i -g vercel

# 登录
vercel login

# 在项目根目录执行
vercel

# 生产环境部署
vercel --prod
```

---

## 步骤 3: 配置自定义域名

### 在Vercel中配置

1. **进入项目设置** → **Domains**
2. **添加域名：** `aristutor.ca`
3. **添加域名：** `www.aristutor.ca`

### 在GoDaddy中配置DNS

登录GoDaddy，进入域名管理，配置DNS记录：

#### 选项1: 使用CNAME（推荐）

```
类型    名称    值                           TTL
CNAME   @      cname.vercel-dns.com         3600
CNAME   www    cname.vercel-dns.com         3600
```

#### 选项2: 使用A记录

```
类型    名称    值                           TTL
A       @      [Vercel提供的IP地址]         3600
CNAME   www    cname.vercel-dns.com         3600
```

**注意：** Vercel会在添加域名时显示具体的DNS配置，请按照Vercel的提示配置。

### 等待DNS传播

- DNS更改通常需要几分钟到几小时生效
- 可以使用 [whatsmydns.net](https://www.whatsmydns.net) 检查DNS传播状态

---

## 步骤 4: 配置Supabase生产环境

### 4.1 更新Supabase项目设置

1. **进入Supabase Dashboard**
2. **Settings** → **API**
3. **确认以下配置：**
   - Project URL: `https://ldaqeniugiyvtyiphmih.supabase.co`
   - anon/public key: 用于前端
   - service_role key: 仅用于后端（不要暴露在前端）

### 4.2 配置CORS

在Supabase Dashboard → Settings → API：

```
允许的来源：
- https://aristutor.ca
- https://www.aristutor.ca
- http://localhost:3000 (开发环境)
```

### 4.3 配置Supabase Storage

创建必要的存储桶：

```sql
-- 通过Supabase Dashboard或SQL Editor执行

-- 1. 验证文档存储
INSERT INTO storage.buckets (id, name, public)
VALUES ('verification-docs', 'verification-docs', false);

-- 2. 会话录制
INSERT INTO storage.buckets (id, name, public)
VALUES ('session-recordings', 'session-recordings', false);

-- 3. 笔记文件
INSERT INTO storage.buckets (id, name, public)
VALUES ('notes', 'notes', true);

-- 4. 用户头像
INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true);
```

### 4.4 配置Storage策略

```sql
-- 验证文档：仅用户本人可上传
CREATE POLICY "Users can upload own verification docs"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'verification-docs' AND
  (storage.foldername(name))[1] = auth.uid()::text
);

-- 会话录制：仅参与者可访问
CREATE POLICY "Session participants can view recordings"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'session-recordings' AND
  -- 需要根据session_id验证用户是参与者
  true -- 临时策略，需要根据实际需求完善
);
```

---

## 步骤 5: 配置Stripe支付

### 5.1 创建Stripe账户

1. **访问 [stripe.com](https://stripe.com)** 注册账户
2. **完成账户验证**（需要加拿大银行账户）
3. **获取API密钥：**
   - Dashboard → Developers → API keys
   - 使用 **Live keys**（生产环境）

### 5.2 配置Webhook

1. **Dashboard** → **Developers** → **Webhooks**
2. **Add endpoint:**
   - URL: `https://ldaqeniugiyvtyiphmih.supabase.co/functions/v1/stripe-webhook`
   - Events to send: `payment_intent.succeeded`, `payment_intent.payment_failed`

3. **获取Webhook签名密钥**

### 5.3 创建Stripe Webhook Edge Function

在Supabase中创建Edge Function处理Stripe webhook：

```typescript
// supabase/functions/stripe-webhook/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import Stripe from 'https://esm.sh/stripe@14.0.0'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!, {
  apiVersion: '2023-10-16',
})

serve(async (req) => {
  const signature = req.headers.get('stripe-signature')
  const body = await req.text()
  
  try {
    const event = stripe.webhooks.constructEvent(
      body,
      signature!,
      Deno.env.get('STRIPE_WEBHOOK_SECRET')!
    )
    
    // 处理支付成功事件
    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object
      // 更新用户信用余额
      // ...
    }
    
    return new Response(JSON.stringify({ received: true }), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    return new Response(`Webhook Error: ${err.message}`, { status: 400 })
  }
})
```

---

## 步骤 6: 配置Daily.co视频通话

### 6.1 创建Daily.co账户

1. **访问 [daily.co](https://daily.co)** 注册
2. **创建Domain**（如：aristutor.daily.co）
3. **获取API Key**

### 6.2 安装Daily.co SDK

```bash
npm install @daily-co/daily-js
```

### 6.3 创建Daily.co房间

在Edge Function中创建房间：

```typescript
// supabase/functions/create-daily-room/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

serve(async (req) => {
  const { sessionId } = await req.json()
  
  const response = await fetch('https://api.daily.co/v1/rooms', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${Deno.env.get('DAILY_API_KEY')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: `session-${sessionId}`,
      privacy: 'private',
      properties: {
        enable_recording: 'cloud',
        enable_screenshare: true,
      },
    }),
  })
  
  const room = await response.json()
  return new Response(JSON.stringify(room), {
    headers: { 'Content-Type': 'application/json' },
  })
})
```

---

## 步骤 7: 配置监控和错误追踪

### 7.1 安装Sentry

```bash
npm install @sentry/react @sentry/vite-plugin
```

### 7.2 配置Sentry

```typescript
// src/main.tsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.replayIntegration(),
  ],
  tracesSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
  environment: import.meta.env.MODE,
});
```

### 7.3 更新vite.config.ts

```typescript
import { sentryVitePlugin } from "@sentry/vite-plugin";

export default defineConfig({
  plugins: [
    react(),
    sentryVitePlugin({
      org: "your-org",
      project: "aristutor",
      authToken: process.env.SENTRY_AUTH_TOKEN,
    }),
  ],
  // ...
});
```

---

## 步骤 8: 性能优化

### 8.1 启用Vercel Analytics

在Vercel Dashboard中启用：
- **Analytics** → 启用
- **Speed Insights** → 启用

### 8.2 配置缓存策略

创建 `vercel.json`：

```json
{
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

---

## 步骤 9: 测试清单

### 功能测试
- [ ] 用户注册/登录
- [ ] 引导流程
- [ ] 创建会话
- [ ] 加入视频通话
- [ ] 白板协作
- [ ] 支付购买信用
- [ ] 文件上传

### 性能测试
- [ ] Lighthouse评分 > 90
- [ ] 首屏加载 < 3秒
- [ ] 移动端响应式

### 安全测试
- [ ] HTTPS正常工作
- [ ] RLS策略生效
- [ ] API密钥未暴露

---

## 步骤 10: 上线后监控

### 关键指标
- 错误率（目标：< 0.1%）
- 响应时间（目标：< 200ms）
- 视频通话成功率（目标：> 99%）
- 支付成功率（目标：> 98%）

### 告警设置
- 错误率 > 1%
- 响应时间 > 1秒
- 支付失败率 > 5%

---

## 🔧 故障排查

### 常见问题

**1. DNS未生效**
- 等待24-48小时
- 清除DNS缓存：`sudo dscacheutil -flushcache` (Mac)

**2. SSL证书问题**
- Vercel自动处理，通常无需手动配置

**3. CORS错误**
- 检查Supabase CORS配置
- 确认域名拼写正确

**4. 环境变量未生效**
- 在Vercel Dashboard重新设置
- 重新部署项目

---

## 📞 支持资源

- [Vercel文档](https://vercel.com/docs)
- [Supabase文档](https://supabase.com/docs)
- [Daily.co文档](https://docs.daily.co)
- [Stripe文档](https://stripe.com/docs)

---

**最后更新**: 2025-01-02

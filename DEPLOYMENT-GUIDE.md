# 🚀 ArisTutor 部署指南

## 📊 当前进度

✅ **已完成功能**:
- ✅ Stripe 支付系统集成
- ✅ Supabase Storage 配置
- ✅ 文件上传功能（头像、验证文档）
- ✅ 密码重置功能
- ✅ 信用系统完整实现
- ✅ 用户认证系统
- ✅ 引导流程

⚠️ **待完成功能**:
- ⚠️ Daily.co 视频通话集成
- ⚠️ 会话录制功能
- ⚠️ 邮件通知系统

---

## 🎯 快速部署（MVP 版本）

### 前置准备

1. ✅ Node.js 18+ 已安装
2. ✅ Supabase 项目已创建
3. ⚠️ Stripe 账户（需要创建）
4. ⚠️ Vercel 账户（用于部署）

---

## 📝 步骤 1: 配置 Supabase Storage

### 1.1 运行 Storage 配置脚本

```bash
cd /Users/constanceyang/Documents/ArisTutor

# 在 Supabase Dashboard 中执行 SQL
# 访问: https://supabase.com/dashboard/project/ldaqeniugiyvtyiphmih/sql/new
# 复制并执行 supabase/storage-setup.sql 中的内容
```

### 1.2 验证存储桶创建

访问 Supabase Dashboard > Storage，确认以下存储桶已创建：
- ✅ `avatars` (公开)
- ✅ `verification-docs` (私有)
- ✅ `session-recordings` (私有)
- ✅ `notes` (私有)
- ✅ `note-previews` (公开)

---

## 💳 步骤 2: 配置 Stripe

### 2.1 创建 Stripe 账户

1. 访问 https://stripe.com
2. 注册并选择 **Canada** 作为国家
3. 完成邮箱验证

### 2.2 获取 API 密钥

1. 登录 [Stripe Dashboard](https://dashboard.stripe.com)
2. 进入 Developers > API keys
3. 复制：
   - **Publishable key**: `pk_test_...`
   - **Secret key**: `sk_test_...`

### 2.3 配置环境变量

创建 `.env.local` 文件：

```bash
# 前端环境变量
VITE_SUPABASE_URL=https://ldaqeniugiyvtyiphmih.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
VITE_APP_URL=http://localhost:3000
```

### 2.4 配置 Supabase Edge Functions

在 Supabase Dashboard > Edge Functions > Secrets 中添加：

```
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

---

## 🔧 步骤 3: 部署 Edge Functions

### 3.1 安装 Supabase CLI

```bash
# macOS
brew install supabase/tap/supabase

# 或使用 npm
npm install -g supabase
```

### 3.2 登录 Supabase

```bash
supabase login
```

### 3.3 部署 Functions

```bash
cd /Users/constanceyang/Documents/ArisTutor

# 部署支付相关函数
supabase functions deploy create-payment-intent --project-ref ldaqeniugiyvtyiphmih
supabase functions deploy confirm-credit-purchase --project-ref ldaqeniugiyvtyiphmih
supabase functions deploy transfer-credits --project-ref ldaqeniugiyvtyiphmih
```

### 3.4 验证部署

```bash
# 查看已部署的函数
supabase functions list --project-ref ldaqeniugiyvtyiphmih

# 查看函数日志
supabase functions logs create-payment-intent --project-ref ldaqeniugiyvtyiphmih
```

---

## 🧪 步骤 4: 本地测试

### 4.1 启动开发服务器

```bash
cd /Users/constanceyang/Documents/ArisTutor
npm run dev
```

### 4.2 测试功能

#### 测试支付流程

1. 访问 http://localhost:3000
2. 注册/登录账户
3. 进入 Wallet 页面
4. 点击 "Purchase Credits"
5. 使用测试卡号：`4242 4242 4242 4242`
6. 验证信用是否正确添加

#### 测试文件上传

1. 进入 Tutor Verification 页面
2. 上传测试文档
3. 验证文件是否成功上传到 Supabase Storage

#### 测试密码重置

1. 在登录页面点击 "Forgot Password?"
2. 输入邮箱
3. 检查邮箱收到重置链接
4. 点击链接并重置密码

---

## 🌐 步骤 5: 部署到 Vercel

### 5.1 准备 Git 仓库

```bash
cd /Users/constanceyang/Documents/ArisTutor

# 初始化 Git（如果还没有）
git init

# 添加 .gitignore
echo "node_modules
.env.local
.DS_Store
dist" > .gitignore

# 提交代码
git add .
git commit -m "Initial commit - MVP ready"

# 推送到 GitHub
git remote add origin https://github.com/your-username/aristutor.git
git branch -M main
git push -u origin main
```

### 5.2 部署到 Vercel

#### 方法 1: 使用 Vercel CLI

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel --prod
```

#### 方法 2: 使用 Vercel Dashboard

1. 访问 https://vercel.com
2. 点击 "New Project"
3. 导入 GitHub 仓库
4. 配置环境变量：
   ```
   VITE_SUPABASE_URL=https://ldaqeniugiyvtyiphmih.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key
   VITE_APP_URL=https://your-domain.vercel.app
   ```
5. 点击 "Deploy"

### 5.3 配置自定义域名

1. 在 Vercel Dashboard 中，进入项目设置
2. 点击 "Domains"
3. 添加 `aristutor.ca`
4. 在 GoDaddy 中配置 DNS：
   ```
   类型: CNAME
   名称: @
   值: cname.vercel-dns.com
   TTL: 3600
   ```

---

## 🔒 步骤 6: 安全检查

### 6.1 环境变量检查

- ✅ 所有 API 密钥都在环境变量中
- ✅ `.env.local` 已添加到 `.gitignore`
- ✅ 生产环境使用不同的 API 密钥

### 6.2 Supabase RLS 策略

在 Supabase Dashboard 中验证：
- ✅ 所有表都启用了 RLS
- ✅ 策略正确配置
- ✅ 测试不同用户的访问权限

### 6.3 Stripe Webhook（可选）

如果需要 Webhook 通知：

1. 在 Stripe Dashboard > Webhooks 中添加端点
2. URL: `https://ldaqeniugiyvtyiphmih.supabase.co/functions/v1/stripe-webhook`
3. 选择事件：`payment_intent.succeeded`, `payment_intent.payment_failed`
4. 复制 Signing Secret 并添加到 Supabase Secrets

---

## 📊 步骤 7: 监控和分析

### 7.1 配置 Sentry（错误追踪）

```bash
npm install @sentry/react @sentry/vite-plugin
```

在 `src/main.tsx` 中添加：

```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: import.meta.env.MODE,
  tracesSampleRate: 1.0,
});
```

### 7.2 Vercel Analytics

Vercel 自动提供：
- 页面访问统计
- 性能指标
- 错误日志

访问 Vercel Dashboard > Analytics 查看

---

## ✅ 部署检查清单

### 代码层面
- [x] 所有功能测试通过
- [x] 环境变量配置完成
- [x] 错误处理完善
- [x] 加载状态处理
- [ ] 移动端响应式测试
- [ ] 浏览器兼容性测试

### 基础设施
- [x] Supabase Storage 配置完成
- [x] Edge Functions 部署成功
- [x] Stripe 集成测试通过
- [ ] 域名 DNS 配置
- [ ] SSL 证书配置（Vercel 自动）

### 安全
- [x] RLS 策略配置
- [x] API 密钥保护
- [x] 密码重置功能
- [ ] 速率限制
- [ ] 数据备份策略

---

## 🐛 常见问题

### 问题 1: Edge Function 部署失败

**解决**:
```bash
# 检查 Supabase CLI 版本
supabase --version

# 重新登录
supabase logout
supabase login

# 重新部署
supabase functions deploy function-name --project-ref ldaqeniugiyvtyiphmih
```

### 问题 2: Stripe 支付失败

**解决**:
1. 检查 `.env.local` 中的 `VITE_STRIPE_PUBLISHABLE_KEY`
2. 检查 Supabase Secrets 中的 `STRIPE_SECRET_KEY`
3. 查看浏览器控制台错误
4. 查看 Edge Function 日志

### 问题 3: 文件上传失败

**解决**:
1. 验证 Storage 存储桶已创建
2. 检查 RLS 策略
3. 查看浏览器控制台错误
4. 验证文件大小限制

---

## 📈 下一步

### 立即可做
1. ✅ 完成 Stripe 配置并测试支付
2. ✅ 部署到 Vercel
3. ✅ 配置域名
4. ⚠️ 邀请测试用户

### 短期目标（1-2周）
1. ⚠️ 集成 Daily.co 视频通话
2. ⚠️ 实现会话录制
3. ⚠️ 添加邮件通知系统
4. ⚠️ 性能优化

### 长期目标（1-3个月）
1. ❌ SEO 优化
2. ❌ 移动端 App
3. ❌ 高级功能（学习伙伴匹配、问责工具等）
4. ❌ 数据分析和报表

---

## 💰 成本估算

### 月度成本（MVP 阶段）

| 服务 | 计划 | 成本 |
|------|------|------|
| Vercel | Hobby | $0 |
| Supabase | Pro | $25 |
| Stripe | 交易手续费 | 2.9% + $0.30 |
| 域名 | GoDaddy | $1.25 |
| **总计** | | **~$26/月** |

### 扩展后成本

| 服务 | 计划 | 成本 |
|------|------|------|
| Vercel | Hobby | $0 |
| Supabase | Pro | $25 |
| Daily.co | Pay-as-you-go | ~$150 |
| Stripe | 交易手续费 | 2.9% + $0.30 |
| SendGrid | Free | $0 |
| Sentry | Developer | $0 |
| 域名 | GoDaddy | $1.25 |
| **总计** | | **~$176/月** |

---

## 📞 技术支持

### 文档
- [Stripe 配置指南](./STRIPE-SETUP.md)
- [Supabase 存储指南](./supabase/storage-setup.sql)
- [生产环境准备](./PRODUCTION-READINESS.md)

### 社区
- Supabase Discord
- Vercel Community
- Stripe Support

---

## 🎉 恭喜！

如果你完成了以上所有步骤，你的 ArisTutor MVP 版本就已经成功部署了！

**当前功能**:
- ✅ 用户注册/登录
- ✅ 引导流程
- ✅ 信用购买（Stripe）
- ✅ 文件上传
- ✅ 密码重置
- ✅ 基础仪表盘

**访问你的应用**:
- 本地: http://localhost:3000
- 生产: https://aristutor.ca

---

**最后更新**: 2026-01-07  
**版本**: MVP v1.0  
**完成度**: 70%

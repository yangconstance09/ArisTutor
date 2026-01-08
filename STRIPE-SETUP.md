# Stripe 支付系统配置指南

## 📋 概述

本指南将帮助你配置 Stripe 支付系统，实现信用购买功能。

---

## 🚀 步骤 1: 创建 Stripe 账户

1. 访问 [Stripe 官网](https://stripe.com)
2. 点击 "Start now" 注册账户
3. 选择国家：**Canada**
4. 填写公司/个人信息
5. 完成邮箱验证

---

## 🔑 步骤 2: 获取 API 密钥

### 测试环境密钥（开发用）

1. 登录 [Stripe Dashboard](https://dashboard.stripe.com)
2. 点击右上角 "Developers"
3. 选择 "API keys"
4. 复制以下密钥：
   - **Publishable key** (以 `pk_test_` 开头)
   - **Secret key** (以 `sk_test_` 开头，点击 "Reveal test key")

### 生产环境密钥（上线后）

1. 完成 Stripe 账户验证
2. 切换到 "Production" 模式
3. 获取生产环境密钥：
   - **Publishable key** (以 `pk_live_` 开头)
   - **Secret key** (以 `sk_live_` 开头)

---

## ⚙️ 步骤 3: 配置环境变量

### 前端配置

在项目根目录创建 `.env.local` 文件：

```bash
# 复制示例文件
cp .env.example .env.local
```

编辑 `.env.local`，添加 Stripe Publishable Key：

```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
```

### Supabase Edge Functions 配置

1. 访问 [Supabase Dashboard](https://supabase.com/dashboard/project/ldaqeniugiyvtyiphmih)
2. 点击左侧 "Edge Functions"
3. 点击 "Manage secrets"
4. 添加以下环境变量：

```
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
```

---

## 📤 步骤 4: 部署 Edge Functions

### 安装 Supabase CLI

```bash
# macOS
brew install supabase/tap/supabase

# 或使用 npm
npm install -g supabase
```

### 登录 Supabase

```bash
supabase login
```

### 部署 Functions

```bash
cd /Users/constanceyang/Documents/ArisTutor

# 部署创建支付意图函数
supabase functions deploy create-payment-intent --project-ref ldaqeniugiyvtyiphmih

# 部署确认购买函数
supabase functions deploy confirm-credit-purchase --project-ref ldaqeniugiyvtyiphmih

# 部署转账函数
supabase functions deploy transfer-credits --project-ref ldaqeniugiyvtyiphmih
```

---

## 🧪 步骤 5: 测试支付流程

### 使用 Stripe 测试卡

Stripe 提供测试卡号用于开发：

| 卡号 | 场景 |
|------|------|
| `4242 4242 4242 4242` | 成功支付 |
| `4000 0000 0000 9995` | 余额不足 |
| `4000 0000 0000 0002` | 卡被拒绝 |

**测试信息：**
- 到期日期：任何未来日期（如 12/34）
- CVC：任意 3 位数字（如 123）
- 邮编：任意邮编（如 K1A 0B1）

### 测试步骤

1. 启动开发服务器：
```bash
npm run dev
```

2. 访问 http://localhost:3000
3. 登录账户
4. 进入 Wallet 页面
5. 点击 "Purchase Credits"
6. 选择信用包
7. 使用测试卡号完成支付
8. 验证信用是否正确添加

---

## 🔔 步骤 6: 配置 Webhook（可选）

Webhook 用于接收 Stripe 的支付事件通知。

### 创建 Webhook Endpoint

1. 在 Stripe Dashboard 中，进入 "Developers" > "Webhooks"
2. 点击 "Add endpoint"
3. 输入 URL：
```
https://ldaqeniugiyvtyiphmih.supabase.co/functions/v1/stripe-webhook
```
4. 选择事件：
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
5. 复制 "Signing secret"（以 `whsec_` 开头）

### 添加 Webhook Secret

在 Supabase Dashboard 的 Edge Functions secrets 中添加：

```
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
```

---

## 💳 信用包定价

当前配置的信用包：

| 包 | 信用数 | 奖励 | 总计 | 价格 (CAD) | 单价 |
|----|--------|------|------|-----------|------|
| 小包 | 50 | 0 | 50 | $9.99 | $0.200 |
| 中包 | 100 | 5 | 105 | $18.99 | $0.181 |
| 大包 | 200 | 15 | 215 | $34.99 | $0.163 |
| 超值包 | 500 | 50 | 550 | $79.99 | $0.145 |

可以在以下文件中修改定价：
- 前端：`src/components/CreditPurchaseModal.tsx`
- 后端：`supabase/functions/create-payment-intent/index.ts`

---

## 🔒 安全最佳实践

### ✅ 已实现
- ✅ Secret Key 仅在服务器端使用
- ✅ Publishable Key 可以公开
- ✅ 使用 Stripe Elements 处理敏感信息
- ✅ 支付确认在服务器端验证

### ⚠️ 注意事项
- 🔐 **永远不要**在前端代码中暴露 Secret Key
- 🔐 **永远不要**将 `.env.local` 提交到 Git
- 🔐 生产环境使用 `pk_live_` 和 `sk_live_` 密钥
- 🔐 定期轮换 API 密钥

---

## 📊 监控和分析

### Stripe Dashboard

访问 [Stripe Dashboard](https://dashboard.stripe.com) 查看：
- 实时支付状态
- 交易历史
- 收入报表
- 失败支付分析

### 关键指标
- 成功率
- 平均交易金额
- 退款率
- 客户终身价值

---

## 🐛 常见问题

### 问题 1: "Invalid API key"

**原因**: API 密钥配置错误

**解决**:
1. 检查 `.env.local` 中的 `VITE_STRIPE_PUBLISHABLE_KEY`
2. 检查 Supabase secrets 中的 `STRIPE_SECRET_KEY`
3. 确保使用正确的测试/生产密钥

### 问题 2: "Payment failed"

**原因**: 测试卡号错误或网络问题

**解决**:
1. 使用正确的测试卡号：`4242 4242 4242 4242`
2. 检查网络连接
3. 查看浏览器控制台错误

### 问题 3: Edge Function 调用失败

**原因**: Function 未部署或环境变量未配置

**解决**:
1. 确认 Function 已部署：
```bash
supabase functions list --project-ref ldaqeniugiyvtyiphmih
```
2. 检查 Supabase secrets 配置
3. 查看 Function 日志：
```bash
supabase functions logs create-payment-intent --project-ref ldaqeniugiyvtyiphmih
```

### 问题 4: 信用未添加

**原因**: 支付成功但数据库更新失败

**解决**:
1. 检查 `confirm-credit-purchase` Function 日志
2. 验证数据库 RLS 策略
3. 检查 `credits` 表是否存在

---

## 🚀 上线前检查

### 切换到生产环境

1. ✅ 完成 Stripe 账户验证
2. ✅ 获取生产环境 API 密钥
3. ✅ 更新环境变量（使用 `pk_live_` 和 `sk_live_`）
4. ✅ 配置生产环境 Webhook
5. ✅ 测试真实支付流程
6. ✅ 设置支付失败通知
7. ✅ 配置退款政策

---

## 💰 费用说明

### Stripe 收费标准（加拿大）

- **交易手续费**: 2.9% + $0.30 CAD
- **无月费**
- **无设置费**
- **退款**: 手续费不退还

### 示例计算

用户购买 $9.99 的信用包：
- 收入：$9.99
- Stripe 手续费：$9.99 × 2.9% + $0.30 = $0.59
- 净收入：$9.39

---

## 📚 相关文档

- [Stripe 官方文档](https://stripe.com/docs)
- [Stripe Testing](https://stripe.com/docs/testing)
- [Supabase Edge Functions](https://supabase.com/docs/guides/functions)
- [Stripe Elements](https://stripe.com/docs/stripe-js)

---

## ✅ 完成！

配置完成后，你的应用就可以接受信用购买了！

**下一步**:
- 配置 Supabase Storage（文件上传）
- 集成 Daily.co（视频通话）
- 添加邮件通知系统

---

**最后更新**: 2026-01-07

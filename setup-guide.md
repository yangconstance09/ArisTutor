# ArisTutor - 开发环境配置指南

## 1. 前置要求

### 1.1 必需软件
- **Node.js**: v18.0.0 或更高版本
- **npm**: v9.0.0 或更高版本（或使用yarn/pnpm）
- **Git**: 最新版本
- **Supabase CLI**: v1.0.0 或更高版本（可选，用于本地开发）

### 1.2 推荐工具
- **VS Code**: 推荐的代码编辑器
- **VS Code扩展**:
  - ESLint
  - Prettier
  - Tailwind CSS IntelliSense
  - TypeScript Vue Plugin (Volar)

## 2. 项目初始化

### 2.1 克隆或创建项目

```bash
# 如果从Git仓库克隆
git clone <repository-url> aris-tutor
cd aris-tutor

# 或者创建新项目
mkdir aris-tutor
cd aris-tutor
```

### 2.2 安装依赖

```bash
# 使用npm
npm install

# 或使用yarn
yarn install

# 或使用pnpm
pnpm install
```

### 2.3 安装Supabase CLI（可选）

```bash
# macOS
brew install supabase/tap/supabase

# Windows (使用Scoop)
scoop bucket add supabase https://github.com/supabase/scoop-bucket.git
scoop install supabase

# Linux
npm install -g supabase
```

## 3. 环境变量配置

### 3.1 创建环境变量文件

```bash
# 创建.env.local文件
touch .env.local
```

### 3.2 配置环境变量

```env
# .env.local

# Supabase配置
VITE_SUPABASE_URL=https://ldaqeniugiyvtyiphmih.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxkYXFlbml1Z2l5dnR5aXBobWloIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjczNjQxNTEsImV4cCI6MjA4Mjk0MDE1MX0.wESlIzX8Omnpg2YL9taaFFv9ZUjSE0VT7o5wuwLPQ14

# 支付配置（待实现）
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key

# WebRTC配置（待实现）
VITE_AGORA_APP_ID=your_agora_app_id
VITE_AGORA_APP_CERTIFICATE=your_agora_app_certificate

# 错误监控（可选）
VITE_SENTRY_DSN=your_sentry_dsn

# 开发环境配置
VITE_ENV=development
```

### 3.3 获取Supabase凭证

1. 访问 [Supabase Dashboard](https://app.supabase.com)
2. 选择或创建项目
3. 进入 **Settings** > **API**
4. 复制以下信息：
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon public** key → `VITE_SUPABASE_ANON_KEY`

## 4. Supabase配置

### 4.1 数据库设置

#### 4.1.1 运行数据库迁移

```bash
# 使用Supabase CLI（推荐）
supabase init
supabase link --project-ref ldaqeniugiyvtyiphmih

# 创建迁移文件
supabase migration new init_schema

# 编辑迁移文件，添加技术文档中的SQL
# 然后推送迁移
supabase db push
```

#### 4.1.2 手动执行SQL（备选方案）

1. 访问 Supabase Dashboard
2. 进入 **SQL Editor**
3. 复制技术文档第3节的SQL语句
4. 执行SQL创建表和索引

### 4.2 配置Row Level Security (RLS)

```sql
-- 在Supabase SQL Editor中执行
-- 参考技术文档第3.3节的RLS策略
```

### 4.3 配置Storage

#### 4.3.1 创建Storage Buckets

1. 进入 Supabase Dashboard > **Storage**
2. 创建以下buckets：
   - `documents` - 用于验证文档
   - `notes` - 用于笔记文件
   - `recordings` - 用于会话录制（未来）

#### 4.3.2 设置Storage策略

```sql
-- 允许用户上传自己的文档
CREATE POLICY "Users can upload own documents"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'documents' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- 允许用户读取自己的文档
CREATE POLICY "Users can read own documents"
ON storage.objects FOR SELECT
USING (
  bucket_id = 'documents' AND
  auth.uid()::text = (storage.foldername(name))[1]
);
```

### 4.4 配置Edge Functions

#### 4.4.1 部署Edge Functions

```bash
# 登录Supabase
supabase login

# 链接项目
supabase link --project-ref ldaqeniugiyvtyiphmih

# 部署函数
supabase functions deploy make-server-19aec8df
```

#### 4.4.2 配置函数环境变量

在Supabase Dashboard中：
1. 进入 **Edge Functions**
2. 选择函数
3. 添加环境变量（如需要）

## 5. 开发服务器启动

### 5.1 启动开发服务器

```bash
npm run dev
```

服务器将在 `http://localhost:3000` 启动（根据vite.config.ts配置）

### 5.2 验证安装

1. 打开浏览器访问 `http://localhost:3000`
2. 应该看到Landing Page
3. 尝试注册/登录功能
4. 检查浏览器控制台是否有错误

## 6. 代码质量工具配置

### 6.1 ESLint配置

创建 `.eslintrc.json`:

```json
{
  "extends": [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react-hooks/recommended"
  ],
  "parser": "@typescript-eslint/parser",
  "plugins": ["@typescript-eslint", "react-hooks"],
  "rules": {
    "@typescript-eslint/no-unused-vars": "warn",
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/exhaustive-deps": "warn"
  }
}
```

### 6.2 Prettier配置

创建 `.prettierrc`:

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false
}
```

### 6.3 Git Hooks（可选）

使用Husky设置pre-commit hooks:

```bash
npm install --save-dev husky lint-staged

# 初始化husky
npx husky install

# 添加pre-commit hook
npx husky add .husky/pre-commit "npx lint-staged"
```

创建 `.lintstagedrc.json`:

```json
{
  "*.{ts,tsx}": ["eslint --fix", "prettier --write"],
  "*.{json,md}": ["prettier --write"]
}
```

## 7. VS Code配置

### 7.1 工作区设置

创建 `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"]
  ]
}
```

### 7.2 推荐扩展

创建 `.vscode/extensions.json`:

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-typescript-next",
    "supabase.supabase-vscode"
  ]
}
```

## 8. 常见问题排查

### 8.1 依赖安装失败

**问题**: `npm install` 失败

**解决方案**:
```bash
# 清除缓存
npm cache clean --force

# 删除node_modules和package-lock.json
rm -rf node_modules package-lock.json

# 重新安装
npm install
```

### 8.2 Supabase连接失败

**问题**: 无法连接到Supabase

**检查清单**:
1. 验证环境变量是否正确设置
2. 检查Supabase项目是否激活
3. 验证API密钥是否正确
4. 检查网络连接和CORS设置

### 8.3 样式不生效

**问题**: Tailwind CSS样式未应用

**解决方案**:
1. 确保`index.css`正确导入到`main.tsx`
2. 检查`tailwind.config.js`配置
3. 验证PostCSS配置
4. 重启开发服务器

### 8.4 TypeScript错误

**问题**: TypeScript类型错误

**解决方案**:
```bash
# 重新生成类型定义
npm run type-check

# 或使用tsc直接检查
npx tsc --noEmit
```

## 9. 开发工作流

### 9.1 创建新功能分支

```bash
# 创建并切换到新分支
git checkout -b feature/new-feature

# 开发完成后提交
git add .
git commit -m "feat: add new feature"

# 推送到远程
git push origin feature/new-feature
```

### 9.2 运行测试（待配置）

```bash
# 运行单元测试
npm run test

# 运行E2E测试
npm run test:e2e

# 运行所有测试
npm run test:all
```

### 9.3 构建生产版本

```bash
# 构建
npm run build

# 预览构建结果
npm run preview
```

## 10. 部署准备

### 10.1 环境变量检查

确保生产环境变量已配置：
- Supabase URL和密钥
- 支付API密钥
- 其他第三方服务密钥

### 10.2 构建优化

```bash
# 分析构建大小
npm run build -- --analyze

# 检查未使用的依赖
npx depcheck
```

### 10.3 部署到Vercel

```bash
# 安装Vercel CLI
npm i -g vercel

# 部署
vercel

# 或连接GitHub仓库自动部署
```

## 11. 有用的命令

```bash
# 开发
npm run dev              # 启动开发服务器
npm run build           # 构建生产版本
npm run preview         # 预览构建结果

# 代码质量
npm run lint            # 运行ESLint
npm run format          # 格式化代码（Prettier）
npm run type-check      # TypeScript类型检查

# Supabase
supabase start          # 启动本地Supabase（需要Docker）
supabase db reset       # 重置本地数据库
supabase functions serve # 本地测试Edge Functions
```

## 12. 下一步

1. ✅ 完成环境配置
2. 📖 阅读[迁移指南](./migration-guide.md)
3. 🔧 查看[实现细节](./implementation-details.md)
4. 🚀 开始开发！

## 13. 获取帮助

- **技术文档**: [technical-specification.md](./technical-specification.md)
- **需求文档**: [requirements.md](./requirements.md)
- **Supabase文档**: https://supabase.com/docs
- **React文档**: https://react.dev
- **Vite文档**: https://vitejs.dev

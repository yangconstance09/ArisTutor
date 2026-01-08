# 🔧 ArisTutor 环境配置指南

## 📋 前置要求

### 必需软件

1. **Node.js 18+** 
   - 下载: https://nodejs.org/
   - 或使用 Homebrew: `brew install node`
   - 验证: `node --version`

2. **npm** (通常随 Node.js 一起安装)
   - 验证: `npm --version`

### 推荐工具

- **Git** (用于版本控制)
- **VS Code** 或 **Cursor** (代码编辑器)

---

## 🚀 快速启动（一键脚本）

### macOS / Linux

```bash
cd /Users/constanceyang/Documents/ArisTutor
./setup-and-run.sh
```

这个脚本会自动：
1. ✅ 检测 Node.js 安装
2. ✅ 安装项目依赖
3. ✅ 检查配置
4. ✅ 启动开发服务器

---

## 📝 手动配置步骤

### 步骤 1: 安装 Node.js

**macOS (使用 Homebrew):**
```bash
brew install node
```

**或下载安装包:**
- 访问 https://nodejs.org/
- 下载 LTS 版本
- 运行安装程序

**验证安装:**
```bash
node --version  # 应该显示 v18.x.x 或更高
npm --version   # 应该显示 9.x.x 或更高
```

### 步骤 2: 安装项目依赖

```bash
cd /Users/constanceyang/Documents/ArisTutor
npm install
```

这将会安装所有必需的依赖包（约 2-3 分钟）

### 步骤 3: 配置环境变量（可选）

项目已配置默认的 Supabase 连接，如果需要覆盖，创建 `.env.local`:

```bash
# 复制示例文件（如果存在）
cp .env.example .env.local

# 或手动创建
cat > .env.local << EOF
VITE_SUPABASE_URL=https://ldaqeniugiyvtyiphmih.supabase.co
VITE_SUPABASE_ANON_KEY=your-key-here
VITE_APP_URL=http://localhost:3000
EOF
```

**注意**: 默认配置已在 `src/utils/supabase/info.ts` 中设置，通常不需要修改。

### 步骤 4: 启动开发服务器

```bash
npm run dev
```

服务器启动后，访问: **http://localhost:3000**

---

## 🔍 环境检查清单

运行以下命令检查环境：

```bash
# 1. 检查 Node.js
node --version

# 2. 检查 npm
npm --version

# 3. 检查项目目录
cd /Users/constanceyang/Documents/ArisTutor
pwd

# 4. 检查依赖是否安装
ls node_modules 2>/dev/null && echo "✅ 依赖已安装" || echo "❌ 需要运行 npm install"

# 5. 检查 Supabase 配置
grep -q "ldaqeniugiyvtyiphmih" src/utils/supabase/info.ts && echo "✅ Supabase 配置正确" || echo "❌ 需要检查配置"
```

---

## 🛠️ 常见问题解决

### 问题 1: "command not found: node"

**原因**: Node.js 未安装或不在 PATH 中

**解决**:
```bash
# 检查是否安装
which node

# 如果使用 Homebrew
brew install node

# 如果使用 nvm
nvm install --lts
nvm use --lts
```

### 问题 2: "npm: command not found"

**原因**: npm 未安装或不在 PATH 中

**解决**:
- npm 通常随 Node.js 一起安装
- 重新安装 Node.js
- 或使用 `brew install npm`

### 问题 3: 端口 3000 被占用

**解决**:
```bash
# 查找占用端口的进程
lsof -ti:3000

# 杀死进程
kill -9 $(lsof -ti:3000)

# 或使用其他端口（修改 vite.config.ts）
```

### 问题 4: 依赖安装失败

**解决**:
```bash
# 清除缓存
rm -rf node_modules package-lock.json
npm cache clean --force

# 重新安装
npm install
```

### 问题 5: 权限错误

**解决**:
```bash
# 不要使用 sudo 安装 npm 包
# 如果遇到权限问题，修复 npm 权限：
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
```

---

## 📦 项目依赖说明

### 核心依赖

- **React 18.3** - UI 框架
- **TypeScript 5.5** - 类型系统
- **Vite 6.3** - 构建工具
- **Supabase JS 2.49** - 后端服务
- **React Router 6.26** - 路由
- **Tailwind CSS 3.4** - 样式框架
- **Radix UI** - UI 组件库

### 完整列表

查看 `package.json` 了解所有依赖。

---

## 🔐 Supabase 配置

### 当前配置

- **项目ID**: `ldaqeniugiyvtyiphmih`
- **项目URL**: `https://ldaqeniugiyvtyiphmih.supabase.co`
- **配置位置**: `src/utils/supabase/info.ts`

### 数据库表

已创建以下表：
- `sessions` - 会话表
- `notifications` - 通知表
- `credits` - 信用账户
- `credit_transactions` - 交易记录
- `subjects` - 科目表
- `user_subjects` - 用户科目关联

### 查看数据库

访问 Supabase Dashboard:
https://supabase.com/dashboard/project/ldaqeniugiyvtyiphmih

---

## 🧪 测试环境

### 启动后测试

1. **首页**: http://localhost:3000
2. **注册**: 创建新账户
3. **引导流程**: 填写信息
4. **仪表盘**: 查看 Dashboard
5. **会话**: 测试视频通话和白板

### 测试账户

可以使用任何邮箱注册测试账户。

---

## 📊 开发命令

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 类型检查
npm run type-check

# 代码检查
npm run lint
```

---

## 🌐 访问地址

- **本地开发**: http://localhost:3000
- **Supabase Dashboard**: https://supabase.com/dashboard/project/ldaqeniugiyvtyiphmih
- **Supabase API**: https://ldaqeniugiyvtyiphmih.supabase.co

---

## 💡 开发提示

1. **热重载**: 修改代码后自动刷新
2. **TypeScript**: 类型检查在编辑器中实时显示
3. **ESLint**: 代码质量检查
4. **Tailwind**: 使用类名快速样式化

---

## 📞 需要帮助？

如果遇到问题：

1. 检查 Node.js 版本: `node --version` (需要 18+)
2. 清除缓存: `rm -rf node_modules && npm install`
3. 查看错误日志
4. 检查 Supabase 连接

---

**配置完成后，运行 `./setup-and-run.sh` 启动项目！** 🚀

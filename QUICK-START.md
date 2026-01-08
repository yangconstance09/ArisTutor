# 🚀 快速启动指南

## 方法1: 使用启动脚本（推荐）

在终端中运行：

```bash
cd /Users/constanceyang/Documents/ArisTutor
./start.sh
```

脚本会自动：
1. ✅ 检查 Node.js 和 npm 是否安装
2. ✅ 安装依赖（如果未安装）
3. ✅ 启动开发服务器

## 方法2: 手动启动

### 步骤1: 安装依赖（首次运行）

```bash
cd /Users/constanceyang/Documents/ArisTutor
npm install
```

### 步骤2: 启动开发服务器

```bash
npm run dev
```

### 步骤3: 打开浏览器

访问：**http://localhost:3000**

---

## 📋 前置要求

- ✅ Node.js 18+ 
- ✅ npm 或 yarn

### 检查是否已安装：

```bash
node --version
npm --version
```

### 如果未安装：

**macOS (使用 Homebrew):**
```bash
brew install node
```

**或访问官网下载:**
https://nodejs.org/

---

## 🧪 测试功能

### 1. 首页
- 访问 http://localhost:3000
- 查看 Landing Page

### 2. 用户注册/登录
- 点击 "Sign Up" 或 "Sign In"
- 使用邮箱注册新账户

### 3. 引导流程
- 注册后会自动进入引导流程
- 填写基本信息、选择科目、设置可用时间

### 4. 仪表盘
- 登录后进入 Dashboard
- 切换学生/导师模式
- 查看通知和统计

### 5. 会话功能
- 访问 Sessions 页面
- 查看会话列表
- 测试加入会话（视频通话和白板）

---

## 🔧 常见问题

### 端口被占用

如果 3000 端口被占用，Vite 会自动使用下一个可用端口（如 3001）。

### 依赖安装失败

```bash
# 清除缓存后重试
rm -rf node_modules package-lock.json
npm install
```

### 构建错误

```bash
# 检查 TypeScript 类型错误
npm run type-check

# 检查 ESLint 错误
npm run lint
```

---

## 📝 开发命令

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

- **开发服务器**: http://localhost:3000
- **Supabase Dashboard**: https://supabase.com/dashboard/project/ldaqeniugiyvtyiphmih
- **项目ID**: ldaqeniugiyvtyiphmih

---

## 💡 提示

- 开发服务器支持热重载，修改代码后自动刷新
- 所有 Supabase 配置已在 `src/utils/supabase/info.ts` 中设置
- 数据库表已创建，可以直接使用

---

**开始测试吧！** 🎉

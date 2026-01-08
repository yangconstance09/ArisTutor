# 🚀 立即运行 ArisTutor

## 最简单的方法

在你的终端（Terminal）中运行：

```bash
cd /Users/constanceyang/Documents/ArisTutor
./setup-and-run.sh
```

这个脚本会自动完成所有配置和启动！

---

## 如果脚本无法运行

### 方法 1: 检查 Node.js

首先确认 Node.js 已安装：

```bash
node --version
npm --version
```

如果没有安装，使用 Homebrew 安装：

```bash
brew install node
```

### 方法 2: 手动启动

```bash
# 1. 进入项目目录
cd /Users/constanceyang/Documents/ArisTutor

# 2. 安装依赖（首次运行）
npm install

# 3. 启动开发服务器
npm run dev
```

---

## ✅ 启动成功的标志

看到以下输出表示启动成功：

```
  VITE v6.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

然后打开浏览器访问：**http://localhost:3000**

---

## 🎯 快速测试

1. **首页**: 查看 Landing Page
2. **注册**: 点击 "Sign Up" 创建账户
3. **引导**: 完成引导流程
4. **仪表盘**: 查看 Dashboard
5. **会话**: 测试功能

---

## ❓ 遇到问题？

查看详细配置指南: `ENVIRONMENT-SETUP.md`

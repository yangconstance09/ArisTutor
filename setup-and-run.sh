#!/bin/bash

# ArisTutor 环境配置和启动脚本
# 这个脚本会自动检测和配置环境，然后启动开发服务器

set -e  # 遇到错误立即退出

echo "🚀 ArisTutor 环境配置和启动脚本"
echo "=================================="
echo ""

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 进入项目目录
cd "$(dirname "$0")"
PROJECT_DIR=$(pwd)
echo "📍 项目目录: $PROJECT_DIR"
echo ""

# 函数：查找 Node.js
find_node() {
    # 常见的 Node.js 安装路径
    local paths=(
        "/usr/local/bin/node"
        "/opt/homebrew/bin/node"
        "$HOME/.nvm/versions/node/*/bin/node"
        "/usr/bin/node"
        "$(which node 2>/dev/null)"
    )
    
    for path in "${paths[@]}"; do
        if [ -f "$path" ] || command -v "$path" &> /dev/null; then
            # 处理通配符路径
            if [[ "$path" == *"*"* ]]; then
                local found=$(ls -d $path 2>/dev/null | head -1)
                if [ -n "$found" ]; then
                    echo "$found"
                    return 0
                fi
            else
                echo "$path"
                return 0
            fi
        fi
    done
    
    return 1
}

# 检查 Node.js
echo "🔍 检查 Node.js 安装..."
NODE_PATH=$(find_node)

if [ -z "$NODE_PATH" ] || [ ! -f "$NODE_PATH" ]; then
    echo -e "${RED}❌ 未找到 Node.js${NC}"
    echo ""
    echo "请先安装 Node.js:"
    echo ""
    echo "方法1: 使用 Homebrew (推荐)"
    echo "  brew install node"
    echo ""
    echo "方法2: 访问官网下载"
    echo "  https://nodejs.org/"
    echo ""
    echo "方法3: 使用 nvm"
    echo "  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash"
    echo "  nvm install --lts"
    echo ""
    exit 1
fi

# 设置 PATH（包含 Node.js 所在目录）
NODE_DIR=$(dirname "$NODE_PATH")
export PATH="$NODE_DIR:$PATH"

# 验证 Node.js 和 npm
NODE_VERSION=$("$NODE_PATH" --version 2>/dev/null || echo "unknown")
NPM_PATH="$NODE_DIR/npm"
if [ ! -f "$NPM_PATH" ]; then
    NPM_PATH=$(which npm 2>/dev/null || echo "")
fi

if [ -z "$NPM_PATH" ] || [ ! -f "$NPM_PATH" ]; then
    echo -e "${RED}❌ 未找到 npm${NC}"
    echo "Node.js 已安装但 npm 未找到，请重新安装 Node.js"
    exit 1
fi

NPM_VERSION=$("$NPM_PATH" --version 2>/dev/null || echo "unknown")

echo -e "${GREEN}✅ Node.js 版本: $NODE_VERSION${NC}"
echo -e "${GREEN}✅ npm 版本: $NPM_VERSION${NC}"
echo ""

# 检查环境变量文件
echo "📝 检查环境配置..."
if [ ! -f ".env.local" ]; then
    echo -e "${YELLOW}⚠️  .env.local 不存在，使用默认配置${NC}"
else
    echo -e "${GREEN}✅ 找到 .env.local${NC}"
fi
echo ""

# 检查依赖
echo "📦 检查项目依赖..."
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}⚠️  node_modules 不存在，开始安装依赖...${NC}"
    echo ""
    "$NPM_PATH" install
    
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ 依赖安装失败${NC}"
        exit 1
    fi
    echo ""
    echo -e "${GREEN}✅ 依赖安装完成${NC}"
else
    echo -e "${GREEN}✅ 依赖已安装${NC}"
    
    # 检查 package.json 是否有更新
    if [ "package.json" -nt "node_modules" ]; then
        echo -e "${YELLOW}⚠️  package.json 已更新，重新安装依赖...${NC}"
        "$NPM_PATH" install
    fi
fi
echo ""

# 检查 Supabase 配置
echo "🔐 检查 Supabase 配置..."
if grep -q "ldaqeniugiyvtyiphmih" src/utils/supabase/info.ts 2>/dev/null; then
    echo -e "${GREEN}✅ Supabase 配置已设置${NC}"
    echo "   项目ID: ldaqeniugiyvtyiphmih"
else
    echo -e "${YELLOW}⚠️  请检查 Supabase 配置${NC}"
fi
echo ""

# 启动开发服务器
echo "🌐 启动开发服务器..."
echo "=================================="
echo ""
echo -e "${GREEN}📍 访问地址: http://localhost:3000${NC}"
echo -e "${GREEN}📝 按 Ctrl+C 停止服务器${NC}"
echo ""
echo "=================================="
echo ""

# 启动 Vite 开发服务器
"$NPM_PATH" run dev

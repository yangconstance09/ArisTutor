# ArisTutor - Figma到项目迁移指南

## 概述

本文档指导如何将Figma设计导出的代码迁移到完整的ArisTutor项目中。

## 1. 项目结构对比

### Figma导出项目结构
```
Peer-to-Peer Tutoring Website/
├── src/
│   ├── components/
│   │   ├── ui/ (48个组件)
│   │   └── [其他组件]
│   ├── pages/ (12个页面)
│   ├── constants/
│   ├── utils/
│   └── App.tsx
└── package.json
```

### 目标项目结构
```
aris-tutor/
├── src/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── contexts/
│   ├── services/
│   ├── types/
│   └── utils/
├── supabase/
└── [配置文件]
```

## 2. 迁移步骤

### 步骤1: 复制核心文件

#### 1.1 复制页面组件
```bash
# 从Figma项目复制所有页面
cp -r "Peer-to-Peer Tutoring Website/src/pages" aris-tutor/src/
```

#### 1.2 复制UI组件库
```bash
# 复制完整的UI组件库
cp -r "Peer-to-Peer Tutoring Website/src/components/ui" aris-tutor/src/components/
```

#### 1.3 复制常量文件
```bash
# 复制科目常量
cp "Peer-to-Peer Tutoring Website/src/constants/subjects.ts" aris-tutor/src/constants/
```

#### 1.4 复制样式文件
```bash
# 复制Tailwind CSS配置
cp "Peer-to-Peer Tutoring Website/src/index.css" aris-tutor/src/
cp "Peer-to-Peer Tutoring Website/src/styles/globals.css" aris-tutor/src/styles/
```

### 步骤2: 更新App.tsx

Figma项目的`App.tsx`使用简单的页面状态管理。需要更新为使用React Router：

```typescript
// 原Figma代码使用状态管理路由
const [currentPage, setCurrentPage] = useState<string>('landing');

// 需要迁移到React Router
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        {/* ... 其他路由 */}
      </Routes>
    </BrowserRouter>
  );
}
```

### 步骤3: 更新Supabase配置

#### 3.1 创建环境变量文件
```bash
# 创建 .env.local
cat > aris-tutor/.env.local << EOF
VITE_SUPABASE_URL=https://ldaqeniugiyvtyiphmih.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
EOF
```

#### 3.2 更新Supabase客户端
```typescript
// src/utils/supabase/client.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

### 步骤4: 更新导入路径

Figma项目使用特殊的导入路径（如`sonner@2.0.3`），需要更新为标准导入：

```typescript
// 原Figma代码
import { Toaster } from 'sonner@2.0.3';

// 更新为
import { Toaster } from 'sonner';
```

#### 批量替换脚本
```bash
# 替换所有特殊导入路径
find src -type f -name "*.tsx" -o -name "*.ts" | xargs sed -i '' \
  -e "s/sonner@2.0.3/sonner/g" \
  -e "s/@radix-ui\/react-slot@1.1.2/@radix-ui\/react-slot/g" \
  -e "s/class-variance-authority@0.7.1/class-variance-authority/g"
```

### 步骤5: 更新Vite配置

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // 移除Figma特定的别名配置
});
```

### 步骤6: 创建缺失的Hooks和Contexts

#### 6.1 创建useAuth Hook
```typescript
// src/hooks/useAuth.ts
import { useState, useEffect } from 'react';
import { User } from '@supabase/supabase-js';
import { supabase } from '@/utils/supabase/client';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  return { user, loading };
};
```

#### 6.2 创建AuthContext
```typescript
// src/contexts/AuthContext.tsx
import { createContext, useContext, ReactNode } from 'react';
import { useAuth } from '@/hooks/useAuth';

const AuthContext = createContext<ReturnType<typeof useAuth> | undefined>(
  undefined
);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const auth = useAuth();
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
};
```

### 步骤7: 更新页面组件

#### 7.1 更新DashboardPage
```typescript
// 原Figma代码使用props传递user和onNavigate
// 需要更新为使用hooks和路由

import { useAuthContext } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export function DashboardPage() {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  
  // 替换所有 onNavigate('page') 为 navigate('/page')
  // 替换所有 onSignOut() 为 supabase.auth.signOut()
}
```

### 步骤8: 配置数据库

#### 8.1 运行数据库迁移
```bash
# 使用Supabase CLI
supabase migration new init_schema
# 复制技术文档中的SQL到迁移文件
supabase db push
```

#### 8.2 配置Row Level Security
```sql
-- 在Supabase Dashboard中执行RLS策略
-- 参考技术文档第3.3节
```

### 步骤9: 配置Edge Functions

#### 9.1 复制Edge Function代码
```bash
cp -r "Peer-to-Peer Tutoring Website/src/supabase/functions" aris-tutor/supabase/
```

#### 9.2 部署Edge Functions
```bash
supabase functions deploy make-server-19aec8df
```

### 步骤10: 测试和验证

#### 10.1 运行开发服务器
```bash
npm install
npm run dev
```

#### 10.2 验证功能
- [ ] 用户注册/登录
- [ ] 引导流程
- [ ] 仪表盘显示
- [ ] 页面导航
- [ ] Supabase连接

## 3. 常见问题

### Q1: 导入路径错误
**问题**: `Cannot find module 'sonner@2.0.3'`

**解决**: 更新package.json，确保依赖版本正确，然后更新导入语句。

### Q2: Supabase连接失败
**问题**: `Failed to fetch`

**解决**: 
1. 检查环境变量是否正确设置
2. 验证Supabase项目ID和密钥
3. 检查CORS设置

### Q3: 路由不工作
**问题**: 页面刷新后404

**解决**: 配置Vite的historyApiFallback：
```typescript
// vite.config.ts
export default defineConfig({
  // ...
  server: {
    historyApiFallback: true,
  },
});
```

### Q4: 样式不生效
**问题**: Tailwind CSS样式未应用

**解决**:
1. 确保`index.css`正确导入
2. 检查`tailwind.config.js`配置
3. 验证PostCSS配置

## 4. 后续优化

### 4.1 代码重构
- [ ] 提取重复逻辑到hooks
- [ ] 创建共享组件
- [ ] 统一错误处理

### 4.2 功能完善
- [ ] 实现WebRTC视频通话
- [ ] 集成白板协作
- [ ] 添加支付功能
- [ ] 实现实时通知

### 4.3 性能优化
- [ ] 代码分割
- [ ] 懒加载路由
- [ ] 图片优化
- [ ] 缓存策略

## 5. 迁移检查清单

- [ ] 所有页面组件已复制
- [ ] UI组件库已复制
- [ ] 导入路径已更新
- [ ] Supabase配置完成
- [ ] 路由系统已配置
- [ ] 环境变量已设置
- [ ] 数据库迁移已完成
- [ ] Edge Functions已部署
- [ ] 所有功能测试通过
- [ ] 样式正确显示

## 6. 参考资源

- [Figma设计文件](https://www.figma.com/design/V58mpHvi29759yIHAVEaEM/Peer-to-Peer-Tutoring-Website)
- [技术文档](./technical-specification.md)
- [需求文档](./requirements.md)
- [Supabase文档](https://supabase.com/docs)
- [React Router文档](https://reactrouter.com/)

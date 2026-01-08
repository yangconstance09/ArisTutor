# ArisTutor - 功能实现细节文档

## 1. 核心功能实现

### 1.1 用户认证系统

#### 实现状态
- ✅ 基础认证流程（Supabase Auth）
- ✅ 用户注册/登录
- ⚠️ 社交登录（待实现）
- ⚠️ 密码重置（待实现）

#### 实现细节

```typescript
// src/services/supabase/auth.ts
import { supabase } from './client';

export const authService = {
  async signUp(email: string, password: string, name: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
        },
      },
    });
    if (error) throw error;
    return data;
  },

  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  async getCurrentUser() {
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  },
};
```

### 1.2 引导流程（Onboarding）

#### 实现状态
- ✅ 三步引导流程
- ✅ 角色选择（学生/导师）
- ✅ 科目选择
- ✅ 可用时间设置
- ⚠️ 文件上传验证（待完成）

#### 实现细节

```typescript
// src/pages/OnboardingPage.tsx 关键逻辑

// Step 1: 基本信息收集
const [formData, setFormData] = useState({
  role: '', // 'student' | 'tutor'
  age: '',
  grade: '', // 'middle' | 'high' | 'college' | 'graduate'
  subjects: [] as string[],
  availableTimes: [] as string[],
  hourlyRate: 15,
  parentEmail: '', // 13岁以下用户必需
});

// Step 2: 科目选择
// 使用SUBJECT_CATEGORIES和POPULAR_SUBJECTS常量
// 支持多选和分类展示

// Step 3: 完成引导
const handleComplete = async () => {
  const response = await fetch(
    `https://${projectId}.supabase.co/functions/v1/make-server-19aec8df/user/${user.id}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: JSON.stringify({
        ...formData,
        onboardingComplete: true,
        age: parseInt(formData.age)
      })
    }
  );
};
```

### 1.3 仪表盘（Dashboard）

#### 实现状态
- ✅ 双模式切换（学生/导师）
- ✅ 实时会话提醒
- ✅ 通知系统
- ✅ 统计卡片
- ✅ 快速操作入口

#### 关键功能实现

##### 双模式切换
```typescript
// src/pages/DashboardPage.tsx
const [activeMode, setActiveMode] = useState<'student' | 'tutor'>(
  user.role === 'tutor' ? 'tutor' : 'student'
);

const toggleMode = () => {
  if (user.role !== 'tutor') {
    toast.error('You need to complete tutor onboarding to switch to tutor mode');
    return;
  }
  setActiveMode(prev => prev === 'student' ? 'tutor' : 'student');
};
```

##### 实时会话提醒
```typescript
// 检查即将开始的会话（每60秒）
useEffect(() => {
  const interval = setInterval(checkUpcomingSessions, 60000);
  return () => clearInterval(interval);
}, [user.id]);

const checkUpcomingSessions = () => {
  const now = new Date();
  sessions.forEach(session => {
    const sessionTime = new Date(session.scheduledTime);
    const minutesUntil = (sessionTime.getTime() - now.getTime()) / (1000 * 60);
    
    // 5分钟前通知
    if (minutesUntil > 0 && minutesUntil <= 5) {
      toast.info(`Session starts in ${Math.round(minutesUntil)} minutes!`);
    }
  });
};
```

##### 会话入口控制
```typescript
// 会话开始前5分钟到结束后60分钟内可进入
const canEnterMeeting = (sessionTime: string) => {
  const now = new Date();
  const session = new Date(sessionTime);
  const minutesUntil = (session.getTime() - now.getTime()) / (1000 * 60);
  return minutesUntil <= 5 && minutesUntil >= -60;
};
```

### 1.4 会话系统

#### 实现状态
- ✅ 会话列表展示
- ✅ 会话详情
- ⚠️ 视频通话（UI完成，WebRTC待集成）
- ⚠️ 白板协作（UI完成，实时协作待集成）
- ❌ 会话录制（待实现）

#### 视频通话实现计划

```typescript
// src/hooks/useWebRTC.ts (待实现)
import { useState, useEffect, useRef } from 'react';

export const useWebRTC = (sessionId: string) => {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);

  const initializeConnection = async () => {
    // 1. 获取用户媒体
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });
    setLocalStream(stream);

    // 2. 创建RTCPeerConnection
    const pc = new RTCPeerConnection({
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        // 添加TURN服务器配置
      ],
    });

    // 3. 添加本地流
    stream.getTracks().forEach(track => {
      pc.addTrack(track, stream);
    });

    // 4. 处理远程流
    pc.ontrack = (event) => {
      setRemoteStream(event.streams[0]);
    };

    // 5. 处理ICE候选
    pc.onicecandidate = async (event) => {
      if (event.candidate) {
        // 通过Supabase Realtime发送ICE候选
        await sendIceCandidate(sessionId, event.candidate);
      }
    };

    peerConnectionRef.current = pc;
  };

  return { localStream, remoteStream, initializeConnection };
};
```

#### 白板协作实现计划

```typescript
// src/components/session/Whiteboard.tsx (待实现)
import { Tldraw } from '@tldraw/tldraw';
import { useYjsStore } from '@tldraw/tldraw-yjs';

export const Whiteboard = ({ sessionId }: { sessionId: string }) => {
  const [store] = useYjsStore({
    roomId: `whiteboard:${sessionId}`,
    hostUrl: 'wss://your-yjs-server.com', // 需要配置Yjs服务器
  });

  return (
    <div className="h-full w-full">
      <Tldraw store={store} />
    </div>
  );
};
```

### 1.5 信用系统

#### 实现状态
- ✅ 信用余额显示
- ✅ 信用交易记录（UI完成）
- ⚠️ 信用购买（待实现支付集成）
- ⚠️ 信用交易处理（Edge Function待完善）

#### 实现计划

```typescript
// src/services/api/credits.ts (待实现)
import { supabase } from '@/utils/supabase/client';

export const creditService = {
  async getBalance(userId: string) {
    const { data, error } = await supabase
      .from('credits')
      .select('balance, total_earned, total_spent')
      .eq('user_id', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async getTransactions(userId: string, limit = 50) {
    const { data, error } = await supabase
      .from('credit_transactions')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    return data;
  },

  async purchaseCredits(packageId: string, paymentMethodId: string) {
    // 调用Edge Function处理支付
    const { data, error } = await supabase.functions.invoke('purchase-credits', {
      body: { packageId, paymentMethodId },
    });
    
    if (error) throw error;
    return data;
  },
};
```

### 1.6 通知系统

#### 实现状态
- ✅ 通知UI组件
- ✅ 未读计数
- ⚠️ 实时通知（Supabase Realtime待配置）
- ⚠️ 通知类型处理（待完善）

#### 实现细节

```typescript
// src/hooks/useNotifications.ts (待实现)
import { useState, useEffect } from 'react';
import { supabase } from '@/utils/supabase/client';

export const useNotifications = (userId: string) => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // 加载通知
    loadNotifications();

    // 订阅实时通知
    const channel = supabase
      .channel(`notifications:${userId}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'notifications',
        filter: `user_id=eq.${userId}`,
      }, (payload) => {
        setNotifications(prev => [payload.new, ...prev]);
        setUnreadCount(prev => prev + 1);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId]);

  const loadNotifications = async () => {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(50);
    
    if (!error && data) {
      setNotifications(data);
      setUnreadCount(data.filter(n => !n.read).length);
    }
  };

  const markAsRead = async (notificationId: string) => {
    await supabase
      .from('notifications')
      .update({ read: true })
      .eq('id', notificationId);
    
    setNotifications(prev =>
      prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  return { notifications, unreadCount, markAsRead };
};
```

## 2. 待实现功能

### 2.1 WebRTC视频通话

#### 技术选型
- **方案1**: 原生WebRTC + TURN服务器
- **方案2**: Agora.io SDK（推荐，更稳定）
- **方案3**: Daily.co SDK（易于集成）

#### 实现步骤
1. 选择WebRTC服务提供商
2. 配置TURN/STUN服务器
3. 实现信令服务器（使用Supabase Realtime）
4. 集成视频通话UI
5. 添加录制功能

### 2.2 白板协作

#### 技术选型
- **tldraw**: 现代化、功能丰富
- **Excalidraw**: 简单易用
- **Fabric.js**: 高度可定制

#### 实现步骤
1. 选择白板库
2. 配置Yjs服务器（实时同步）
3. 集成到会话界面
4. 添加文件上传功能
5. 实现协作权限控制

### 2.3 支付系统

#### 技术选型
- **Stripe**: 主要支付网关
- **PayPal**: 备选支付方式

#### 实现步骤
1. 注册Stripe账户
2. 配置Webhook
3. 创建支付UI组件
4. 实现Edge Function处理支付
5. 添加支付历史记录

### 2.4 文件上传

#### 实现步骤
1. 配置Supabase Storage buckets
2. 设置存储策略
3. 实现文件上传组件
4. 添加文件预览功能
5. 实现文件管理

## 3. 性能优化

### 3.1 代码分割

```typescript
// 使用React.lazy进行路由懒加载
import { lazy, Suspense } from 'react';

const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const SessionPage = lazy(() => import('./pages/SessionPage'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/session" element={<SessionPage />} />
      </Routes>
    </Suspense>
  );
}
```

### 3.2 数据缓存

```typescript
// 使用React Query进行数据缓存
import { useQuery } from '@tanstack/react-query';

export const useTutors = (filters: TutorFilters) => {
  return useQuery({
    queryKey: ['tutors', filters],
    queryFn: () => fetchTutors(filters),
    staleTime: 5 * 60 * 1000, // 5分钟
  });
};
```

### 3.3 图片优化

```typescript
// 使用Supabase Image Transformation
const getOptimizedImageUrl = (url: string, width: number) => {
  return `${url}?width=${width}&quality=80`;
};
```

## 4. 安全考虑

### 4.1 数据验证

```typescript
// 使用Zod进行数据验证
import { z } from 'zod';

const sessionSchema = z.object({
  tutorId: z.string().uuid(),
  subjectId: z.string().uuid(),
  startTime: z.string().datetime(),
  duration: z.number().min(15).max(120),
});
```

### 4.2 RLS策略

```sql
-- 确保用户只能访问自己的数据
CREATE POLICY "Users can only view own credits"
  ON credits FOR SELECT
  USING (auth.uid() = user_id);
```

### 4.3 输入清理

```typescript
// 清理用户输入
import DOMPurify from 'dompurify';

const sanitizeInput = (input: string) => {
  return DOMPurify.sanitize(input);
};
```

## 5. 测试策略

### 5.1 单元测试

```typescript
// __tests__/services/credits.test.ts
import { creditService } from '@/services/api/credits';

describe('Credit Service', () => {
  it('should calculate balance correctly', async () => {
    const balance = await creditService.getBalance('user-id');
    expect(balance).toBeDefined();
  });
});
```

### 5.2 集成测试

```typescript
// __tests__/integration/auth.test.ts
import { render, screen } from '@testing-library/react';
import { AuthPage } from '@/pages/AuthPage';

describe('Auth Flow', () => {
  it('should allow user to sign in', async () => {
    render(<AuthPage />);
    // 测试登录流程
  });
});
```

## 6. 部署检查清单

- [ ] 环境变量配置完成
- [ ] 数据库迁移已执行
- [ ] RLS策略已配置
- [ ] Edge Functions已部署
- [ ] Storage buckets已创建
- [ ] CORS设置正确
- [ ] 错误监控已配置
- [ ] 性能监控已启用
- [ ] 备份策略已设置

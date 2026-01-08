# ArisTutor - 技术开发文档

## 1. 技术栈

### 1.1 前端技术栈（基于Figma设计）
- **框架**: React 18.3.1 with TypeScript
- **构建工具**: Vite 6.3.5 (使用 @vitejs/plugin-react-swc)
- **状态管理**: React Context API (内置状态管理)
- **路由**: 基于页面状态的路由系统（App.tsx中实现）
- **UI组件库**: 
  - **Tailwind CSS v4** (使用CSS变量和OKLCH颜色空间)
  - **Radix UI** (48个组件，shadcn/ui风格)
    - Accordion, Alert Dialog, Avatar, Button, Card, Dialog, Dropdown Menu等
  - **Sonner 2.0.3** (Toast通知)
  - **Lucide React 0.487.0** (图标库)
- **表单处理**: 
  - React Hook Form 7.55.0
- **日期处理**: 
  - React Day Picker 8.10.1
- **图表**: 
  - Recharts 2.15.2
- **实时通信**: 
  - Supabase Realtime (实时更新)
  - WebRTC (视频通话 - 待实现)
- **白板功能**: 
  - 待实现（计划使用 tldraw 或 Excalidraw）
- **文件上传**: Supabase Storage
- **支付集成**: Stripe / PayPal SDK (待实现)

### 1.2 后端技术栈（基于Figma设计）
- **BaaS**: Supabase
  - **Project ID**: `ldaqeniugiyvtyiphmih`
  - PostgreSQL (数据库)
  - Supabase Auth (身份认证)
  - Supabase Storage (文件存储)
  - Supabase Realtime (实时订阅)
  - **Edge Functions**: 
    - `make-server-19aec8df` (服务器端逻辑)
    - 使用 Hono 框架
- **视频通话**: 
  - 待实现（计划使用 Agora.io / Daily.co / Twilio Video）
- **支付处理**: 
  - 待实现（计划使用 Stripe API / PayPal API）

### 1.3 开发工具
- **版本控制**: Git
- **代码质量**: ESLint + Prettier
- **类型检查**: TypeScript
- **测试**: Jest + React Testing Library
- **部署**: Vercel / Netlify (前端), Supabase (后端)

## 2. 设计系统

### 2.1 颜色系统（基于Figma设计）

#### 主色调
- **Primary**: `#030213` (深蓝黑)
- **Primary Gradient**: `from-blue-500 to-cyan-400` (蓝色到青色渐变)
- **品牌色**: 
  - Blue: `oklch(.623 .214 259.815)` (blue-500)
  - Cyan: `oklch(.789 .154 211.53)` (cyan-400)

#### 语义颜色
- **Success**: Green (`oklch(.723 .219 149.579)`)
- **Warning**: Yellow (`oklch(.795 .184 86.047)`)
- **Error**: Red (`oklch(.637 .237 25.331)`)
- **Info**: Blue (`oklch(.623 .214 259.815)`)

#### 中性色
- **Gray Scale**: 50-900 (使用OKLCH颜色空间)
- **Background**: `#ffffff` (浅色模式) / `oklch(.145 0 0)` (深色模式)
- **Foreground**: `oklch(.145 0 0)` (浅色模式) / `oklch(.985 0 0)` (深色模式)

### 2.2 字体系统
- **字体族**: 
  - Sans: `ui-sans-serif, system-ui, sans-serif`
  - Mono: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas`
- **字号系统**:
  - `--text-xs`: 0.75rem
  - `--text-sm`: 0.875rem
  - `--text-base`: 1rem
  - `--text-lg`: 1.125rem
  - `--text-xl`: 1.25rem
  - `--text-2xl`: 1.5rem
  - `--text-3xl`: 1.875rem
  - `--text-4xl`: 2.25rem
  - `--text-5xl`: 3rem
  - `--text-6xl`: 3.75rem

### 2.3 间距系统
- **基础单位**: `--spacing: 0.25rem` (4px)
- **常用间距**: 1, 2, 3, 4, 6, 8, 12, 16, 20, 24, 32 (基于4px倍数)

### 2.4 圆角系统
- **基础圆角**: `--radius: 0.625rem` (10px)
- **变体**:
  - `--radius-sm`: calc(var(--radius) - 4px) (6px)
  - `--radius-md`: calc(var(--radius) - 2px) (8px)
  - `--radius-lg`: var(--radius) (10px)
  - `--radius-xl`: calc(var(--radius) + 4px) (14px)
  - `--radius-2xl`: 1rem (16px)

### 2.5 阴影系统
- **sm**: `0 1px 3px 0 rgba(0, 0, 0, 0.1)`
- **md**: `0 4px 6px -1px rgba(0, 0, 0, 0.1)`
- **lg**: `0 10px 15px -3px rgba(0, 0, 0, 0.1)`
- **xl**: `0 20px 25px -5px rgba(0, 0, 0, 0.1)`

## 3. 项目结构（基于Figma导出）

```
aris-tutor/
├── public/
│   └── assets/              # 静态资源（图片等）
├── src/
│   ├── components/
│   │   ├── ui/              # 48个Radix UI基础组件
│   │   │   ├── accordion.tsx
│   │   │   ├── alert-dialog.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── input.tsx
│   │   │   ├── select.tsx
│   │   │   ├── tabs.tsx
│   │   │   └── ... (共48个组件)
│   │   ├── figma/           # Figma相关组件
│   │   │   └── ImageWithFallback.tsx
│   │   ├── Header.tsx       # 页面头部组件
│   │   ├── Footer.tsx       # 页面底部组件
│   │   ├── HeroSection.tsx  # 首页Hero区域
│   │   ├── FeaturesSection.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── SessionInterfacePreview.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── CTASection.tsx
│   │   ├── DashboardContent.tsx
│   │   ├── StatsCards.tsx
│   │   ├── StatsSection.tsx
│   │   └── TutorModeSection.tsx
│   ├── pages/              # 页面组件
│   │   ├── LandingPage.tsx
│   │   ├── AuthPage.tsx
│   │   ├── OnboardingPage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── TutorProfilePage.tsx
│   │   ├── TutorSchedulePage.tsx
│   │   ├── TutorVerificationPage.tsx
│   │   ├── SessionPage.tsx
│   │   ├── WalletPage.tsx
│   │   ├── QAPage.tsx
│   │   ├── NotesMarketplacePage.tsx
│   │   └── ParentalDashboardPage.tsx
│   ├── constants/
│   │   └── subjects.ts      # 科目常量定义
│   ├── guidelines/
│   │   └── Guidelines.md    # 设计指南
│   ├── utils/
│   │   └── supabase/
│   │       └── info.tsx      # Supabase配置信息
│   ├── supabase/
│   │   └── functions/
│   │       └── server/
│   │           ├── index.tsx # Edge Function主文件
│   │           └── kv_store.tsx
│   ├── assets/              # 图片资源
│   │   ├── *.png
│   ├── styles/
│   │   └── globals.css      # 全局样式（Tailwind CSS v4）
│   ├── index.css            # Tailwind CSS入口
│   ├── App.tsx              # 主应用组件（路由逻辑）
│   ├── main.tsx             # 应用入口
│   └── Attributions.md      # 资源归属说明
├── index.html
├── package.json
├── vite.config.ts           # Vite配置（包含路径别名）
├── tsconfig.json
└── README.md
```

## 3. 数据库设计

### 3.1 核心表结构

#### users (用户表)
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT CHECK (role IN ('student', 'tutor', 'parent')) DEFAULT 'student',
  age INTEGER,
  onboarding_complete BOOLEAN DEFAULT FALSE,
  parent_id UUID REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### user_profiles (用户资料表)
```sql
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE UNIQUE NOT NULL,
  education_level TEXT NOT NULL,
  school_year TEXT,
  availability JSONB, -- {days: [], timeSlots: []}
  instant_tutoring_enabled BOOLEAN DEFAULT FALSE,
  scheduled_sessions_enabled BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### subjects (科目表)
```sql
CREATE TABLE subjects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  level TEXT NOT NULL, -- e.g., 'high_school', 'college'
  difficulty TEXT, -- 'beginner', 'intermediate', 'advanced'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### user_subjects (用户科目关联表)
```sql
CREATE TABLE user_subjects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE NOT NULL,
  grade TEXT,
  verified BOOLEAN DEFAULT FALSE,
  verification_document_url TEXT,
  can_tutor BOOLEAN DEFAULT FALSE,
  tutor_price_per_session INTEGER, -- credits
  tutor_price_per_hour INTEGER, -- credits
  rating DECIMAL(3,2) DEFAULT 0.00,
  total_sessions INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, subject_id)
);
```

#### credits (信用账户表)
```sql
CREATE TABLE credits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE UNIQUE NOT NULL,
  balance INTEGER DEFAULT 0 NOT NULL,
  total_earned INTEGER DEFAULT 0,
  total_spent INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### credit_transactions (信用交易记录表)
```sql
CREATE TABLE credit_transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  amount INTEGER NOT NULL, -- positive for credit, negative for debit
  transaction_type TEXT NOT NULL, -- 'earn', 'spend', 'purchase', 'refund', 'hold', 'release'
  related_entity_type TEXT, -- 'session', 'qa', 'notes', 'purchase', 'accountability'
  related_entity_id UUID,
  status TEXT DEFAULT 'completed', -- 'pending', 'completed', 'cancelled', 'on_hold'
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### sessions (会话表)
```sql
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  tutor_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  subject_id UUID REFERENCES subjects(id) NOT NULL,
  session_type TEXT CHECK (session_type IN ('instant', 'scheduled', 'group')) NOT NULL,
  status TEXT CHECK (status IN ('pending', 'accepted', 'in_progress', 'completed', 'cancelled')) DEFAULT 'pending',
  scheduled_start_time TIMESTAMP WITH TIME ZONE,
  actual_start_time TIMESTAMP WITH TIME ZONE,
  end_time TIMESTAMP WITH TIME ZONE,
  duration_minutes INTEGER,
  price INTEGER NOT NULL, -- credits
  credits_on_hold INTEGER DEFAULT 0,
  credits_transferred BOOLEAN DEFAULT FALSE,
  recording_url TEXT,
  student_rating INTEGER CHECK (student_rating >= 1 AND student_rating <= 5),
  student_feedback TEXT,
  tutor_rating INTEGER CHECK (tutor_rating >= 1 AND tutor_rating <= 5),
  tutor_feedback TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### session_participants (会话参与者表 - 用于小组会话)
```sql
CREATE TABLE session_participants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  role TEXT CHECK (role IN ('student', 'tutor')) NOT NULL,
  joined_at TIMESTAMP WITH TIME ZONE,
  left_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(session_id, user_id)
);
```

#### tutor_availability (导师可用时间表)
```sql
CREATE TABLE tutor_availability (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tutor_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  subject_id UUID REFERENCES subjects(id) NOT NULL,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  end_time TIMESTAMP WITH TIME ZONE NOT NULL,
  is_available BOOLEAN DEFAULT TRUE,
  booked_by_session_id UUID REFERENCES sessions(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### qa_questions (问答问题表)
```sql
CREATE TABLE qa_questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  subject_id UUID REFERENCES subjects(id) NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  bounty INTEGER DEFAULT 0, -- credits
  status TEXT DEFAULT 'open', -- 'open', 'answered', 'closed'
  accepted_answer_id UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### qa_answers (问答答案表)
```sql
CREATE TABLE qa_answers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question_id UUID REFERENCES qa_questions(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  is_accepted BOOLEAN DEFAULT FALSE,
  credits_earned INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### notes (笔记表)
```sql
CREATE TABLE notes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  subject_id UUID REFERENCES subjects(id) NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  preview_url TEXT, -- preview image/document
  file_url TEXT NOT NULL, -- actual note file
  price INTEGER NOT NULL, -- credits
  rating DECIMAL(3,2) DEFAULT 0.00,
  total_sales INTEGER DEFAULT 0,
  total_revenue INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### note_purchases (笔记购买记录表)
```sql
CREATE TABLE note_purchases (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  note_id UUID REFERENCES notes(id) ON DELETE CASCADE NOT NULL,
  buyer_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  price INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(note_id, buyer_id)
);
```

#### study_buddies (学习伙伴匹配表)
```sql
CREATE TABLE study_buddies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user1_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  user2_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  status TEXT DEFAULT 'pending', -- 'pending', 'matched', 'blocked'
  matched_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user1_id, user2_id)
);
```

#### accountability_goals (问责目标表)
```sql
CREATE TABLE accountability_goals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  target_date DATE,
  credit_commitment INTEGER DEFAULT 0,
  credit_refunded BOOLEAN DEFAULT FALSE,
  status TEXT DEFAULT 'active', -- 'active', 'completed', 'failed'
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### goal_progress (目标进度记录表)
```sql
CREATE TABLE goal_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  goal_id UUID REFERENCES accountability_goals(id) ON DELETE CASCADE NOT NULL,
  logged_date DATE NOT NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(goal_id, logged_date)
);
```

#### reports (举报表)
```sql
CREATE TABLE reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reporter_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  reported_user_id UUID REFERENCES users(id),
  reported_session_id UUID REFERENCES sessions(id),
  reported_content_type TEXT, -- 'user', 'session', 'message', 'content'
  reported_content_id UUID,
  reason TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'pending', -- 'pending', 'reviewing', 'resolved', 'dismissed'
  moderator_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### notifications (通知表)
```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  type TEXT NOT NULL, -- 'session_request', 'session_accepted', 'session_starting', 'credit_transaction', etc.
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  related_entity_type TEXT,
  related_entity_id UUID,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 3.2 索引设计

```sql
-- 性能优化索引
CREATE INDEX idx_user_subjects_user_id ON user_subjects(user_id);
CREATE INDEX idx_user_subjects_subject_id ON user_subjects(subject_id);
CREATE INDEX idx_sessions_student_id ON sessions(student_id);
CREATE INDEX idx_sessions_tutor_id ON sessions(tutor_id);
CREATE INDEX idx_sessions_status ON sessions(status);
CREATE INDEX idx_sessions_scheduled_start_time ON sessions(scheduled_start_time);
CREATE INDEX idx_tutor_availability_tutor_id ON tutor_availability(tutor_id);
CREATE INDEX idx_tutor_availability_start_time ON tutor_availability(start_time);
CREATE INDEX idx_qa_questions_subject_id ON qa_questions(subject_id);
CREATE INDEX idx_qa_questions_status ON qa_questions(status);
CREATE INDEX idx_notes_subject_id ON notes(subject_id);
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(user_id, read);
CREATE INDEX idx_credit_transactions_user_id ON credit_transactions(user_id);
```

### 3.3 Row Level Security (RLS) 策略

```sql
-- 启用RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE credits ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
-- ... 其他表

-- 示例策略：用户只能查看和更新自己的资料
CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  USING (auth.uid() = user_id);

-- 会话可见性策略
CREATE POLICY "Users can view own sessions"
  ON sessions FOR SELECT
  USING (auth.uid() = student_id OR auth.uid() = tutor_id);

-- 信用账户策略
CREATE POLICY "Users can view own credits"
  ON credits FOR SELECT
  USING (auth.uid() = user_id);
```

## 4. API设计

### 4.1 认证API

#### 注册
```typescript
POST /auth/signup
Body: {
  email: string;
  password: string;
  name: string;
  age?: number;
}
Response: { user: User; session: Session }
```

#### 登录
```typescript
POST /auth/login
Body: {
  email: string;
  password: string;
}
Response: { user: User; session: Session }
```

#### 登出
```typescript
POST /auth/logout
Response: { success: boolean }
```

### 4.2 用户资料API

#### 完成引导流程
```typescript
POST /api/users/onboarding
Body: {
  educationLevel: string;
  schoolYear: string;
  courses: Array<{subjectId: string; grade: string}>;
  tutorSubjects: Array<string>;
  availability: Availability;
  instantTutoringEnabled: boolean;
  scheduledSessionsEnabled: boolean;
  verificationDocuments: Array<File>;
}
Response: { success: boolean; user: User }
```

#### 获取用户资料
```typescript
GET /api/users/:userId/profile
Response: { profile: UserProfile }
```

#### 更新用户资料
```typescript
PATCH /api/users/:userId/profile
Body: Partial<UserProfile>
Response: { profile: UserProfile }
```

### 4.3 导师发现API

#### 搜索导师
```typescript
GET /api/tutors/search
Query: {
  subjectId?: string;
  level?: string;
  minRating?: number;
  verifiedOnly?: boolean;
  availableNow?: boolean;
  sessionType?: 'instant' | 'scheduled';
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
}
Response: {
  tutors: Array<Tutor>;
  total: number;
  page: number;
  limit: number;
}
```

#### 获取导师详情
```typescript
GET /api/tutors/:tutorId
Response: { tutor: TutorDetail }
```

#### 获取导师可用时间
```typescript
GET /api/tutors/:tutorId/availability
Query: {
  startDate: string;
  endDate: string;
}
Response: { slots: Array<TimeSlot> }
```

### 4.4 会话API

#### 创建即时会话请求
```typescript
POST /api/sessions/instant
Body: {
  tutorId: string;
  subjectId: string;
}
Response: { session: Session }
```

#### 创建预定会话
```typescript
POST /api/sessions/scheduled
Body: {
  tutorId: string;
  subjectId: string;
  startTime: string;
  duration: number;
}
Response: { session: Session }
```

#### 接受/拒绝会话请求
```typescript
PATCH /api/sessions/:sessionId/respond
Body: {
  action: 'accept' | 'decline';
}
Response: { session: Session }
```

#### 开始会话
```typescript
POST /api/sessions/:sessionId/start
Response: { session: Session; webrtcToken: string }
```

#### 结束会话
```typescript
POST /api/sessions/:sessionId/end
Response: { session: Session }
```

#### 提交会话评价
```typescript
POST /api/sessions/:sessionId/rating
Body: {
  rating: number;
  feedback: string;
}
Response: { success: boolean }
```

### 4.5 信用系统API

#### 获取信用余额
```typescript
GET /api/credits/balance
Response: { balance: number; transactions: Array<Transaction> }
```

#### 购买信用
```typescript
POST /api/credits/purchase
Body: {
  packageId: string;
  paymentMethodId: string;
}
Response: { transaction: Transaction; paymentIntent: PaymentIntent }
```

#### 获取交易历史
```typescript
GET /api/credits/transactions
Query: {
  page?: number;
  limit?: number;
  type?: string;
}
Response: {
  transactions: Array<Transaction>;
  total: number;
}
```

### 4.6 问答API

#### 发布问题
```typescript
POST /api/qa/questions
Body: {
  subjectId: string;
  title: string;
  content: string;
  bounty?: number;
}
Response: { question: Question }
```

#### 获取问题列表
```typescript
GET /api/qa/questions
Query: {
  subjectId?: string;
  level?: string;
  status?: string;
  page?: number;
}
Response: {
  questions: Array<Question>;
  total: number;
}
```

#### 提交答案
```typescript
POST /api/qa/questions/:questionId/answers
Body: {
  content: string;
}
Response: { answer: Answer }
```

#### 接受答案
```typescript
POST /api/qa/answers/:answerId/accept
Response: { success: boolean; transaction: Transaction }
```

### 4.7 笔记市场API

#### 上传笔记
```typescript
POST /api/notes
Body: FormData {
  subjectId: string;
  title: string;
  description: string;
  file: File;
  preview?: File;
  price: number;
}
Response: { note: Note }
```

#### 获取笔记列表
```typescript
GET /api/notes
Query: {
  subjectId?: string;
  level?: string;
  minRating?: number;
  page?: number;
}
Response: {
  notes: Array<Note>;
  total: number;
}
```

#### 购买笔记
```typescript
POST /api/notes/:noteId/purchase
Response: { purchase: NotePurchase; transaction: Transaction }
```

### 4.8 通知API

#### 获取通知
```typescript
GET /api/notifications
Query: {
  unreadOnly?: boolean;
  page?: number;
}
Response: {
  notifications: Array<Notification>;
  unreadCount: number;
}
```

#### 标记通知为已读
```typescript
PATCH /api/notifications/:notificationId/read
Response: { success: boolean }
```

## 5. 核心功能实现方案

### 5.1 实时通信架构

#### WebRTC视频通话
```typescript
// hooks/useWebRTC.ts
export const useWebRTC = (sessionId: string) => {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [peerConnection, setPeerConnection] = useState<RTCPeerConnection | null>(null);

  // 初始化WebRTC连接
  const initializeConnection = async () => {
    // 1. 获取用户媒体流
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true
    });
    setLocalStream(stream);

    // 2. 创建RTCPeerConnection
    const pc = new RTCPeerConnection({
      iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
    });

    // 3. 添加本地流到peer connection
    stream.getTracks().forEach(track => {
      pc.addTrack(track, stream);
    });

    // 4. 处理远程流
    pc.ontrack = (event) => {
      setRemoteStream(event.streams[0]);
    };

    // 5. 处理ICE候选
    pc.onicecandidate = (event) => {
      if (event.candidate) {
        // 通过Supabase Realtime发送ICE候选
        sendIceCandidate(event.candidate);
      }
    };

    setPeerConnection(pc);
  };

  return { localStream, remoteStream, initializeConnection };
};
```

#### Supabase Realtime订阅
```typescript
// hooks/useRealtime.ts
export const useRealtimeSession = (sessionId: string) => {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const channel = supabase
      .channel(`session:${sessionId}`)
      .on('postgres_changes', {
        event: 'UPDATE',
        schema: 'public',
        table: 'sessions',
        filter: `id=eq.${sessionId}`
      }, (payload) => {
        setSession(payload.new as Session);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [sessionId]);

  return session;
};
```

### 5.2 白板功能实现

#### 使用tldraw实现协作白板
```typescript
// components/session/Whiteboard.tsx
import { Tldraw, TldrawApp } from '@tldraw/tldraw';
import { useYjsStore } from '@tldraw/tldraw-yjs';

export const Whiteboard: React.FC<{ sessionId: string }> = ({ sessionId }) => {
  const [store] = useYjsStore({
    roomId: `whiteboard:${sessionId}`,
    hostUrl: 'wss://your-yjs-server.com'
  });

  return (
    <div className="h-full w-full">
      <Tldraw
        store={store}
        onMount={(app: TldrawApp) => {
          // 配置白板工具
        }}
      />
    </div>
  );
};
```

### 5.3 信用系统实现

#### 信用交易处理
```typescript
// services/api/credits.ts
export const processCreditTransaction = async (
  userId: string,
  amount: number,
  type: TransactionType,
  relatedEntity?: { type: string; id: string }
): Promise<Transaction> => {
  // 使用Supabase Edge Function处理事务
  const { data, error } = await supabase.functions.invoke('process-credit-transaction', {
    body: {
      userId,
      amount,
      type,
      relatedEntity
    }
  });

  if (error) throw error;
  return data;
};
```

#### Supabase Edge Function示例
```typescript
// supabase/functions/process-credit-transaction/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

serve(async (req) => {
  const { userId, amount, type, relatedEntity } = await req.json();
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  );

  // 开始事务
  const { data: credit, error: creditError } = await supabase
    .from('credits')
    .select('balance')
    .eq('user_id', userId)
    .single();

  if (creditError) throw creditError;

  const newBalance = credit.balance + amount;
  if (newBalance < 0) {
    throw new Error('Insufficient credits');
  }

  // 更新余额
  const { error: updateError } = await supabase
    .from('credits')
    .update({ balance: newBalance })
    .eq('user_id', userId);

  if (updateError) throw updateError;

  // 创建交易记录
  const { data: transaction, error: transactionError } = await supabase
    .from('credit_transactions')
    .insert({
      user_id: userId,
      amount,
      transaction_type: type,
      related_entity_type: relatedEntity?.type,
      related_entity_id: relatedEntity?.id,
      status: 'completed'
    })
    .select()
    .single();

  if (transactionError) throw transactionError;

  return new Response(JSON.stringify(transaction), {
    headers: { 'Content-Type': 'application/json' }
  });
});
```

### 5.4 会话状态管理

#### 会话状态机
```typescript
// utils/sessionStateMachine.ts
export enum SessionState {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export const sessionStateTransitions = {
  [SessionState.PENDING]: [SessionState.ACCEPTED, SessionState.CANCELLED],
  [SessionState.ACCEPTED]: [SessionState.IN_PROGRESS, SessionState.CANCELLED],
  [SessionState.IN_PROGRESS]: [SessionState.COMPLETED, SessionState.CANCELLED],
  [SessionState.COMPLETED]: [],
  [SessionState.CANCELLED]: []
};

export const canTransition = (
  currentState: SessionState,
  targetState: SessionState
): boolean => {
  return sessionStateTransitions[currentState].includes(targetState);
};
```

### 5.5 文件上传与存储

#### Supabase Storage集成
```typescript
// services/supabase/storage.ts
export const uploadVerificationDocument = async (
  userId: string,
  subjectId: string,
  file: File
): Promise<string> => {
  const fileExt = file.name.split('.').pop();
  const fileName = `${userId}/${subjectId}/${Date.now()}.${fileExt}`;
  const filePath = `verifications/${fileName}`;

  const { data, error } = await supabase.storage
    .from('documents')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false
    });

  if (error) throw error;

  const { data: { publicUrl } } = supabase.storage
    .from('documents')
    .getPublicUrl(filePath);

  return publicUrl;
};
```

## 6. 前端组件架构

### 6.1 页面组件结构

#### DashboardPage实现示例
```typescript
// pages/DashboardPage.tsx
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRealtimeSessions } from '@/hooks/useRealtime';
import { CreditBalance } from '@/components/credit/CreditBalance';
import { UpcomingSessions } from '@/components/session/UpcomingSessions';
import { QuickActions } from '@/components/layout/QuickActions';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { upcomingSessions, activeRequests } = useRealtimeSessions(user?.id);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <CreditBalance userId={user?.id} />
        <UpcomingSessions sessions={upcomingSessions} />
        <ActiveRequests requests={activeRequests} />
      </div>

      <QuickActions />
    </div>
  );
};
```

### 6.2 自定义Hooks

#### useAuth Hook
```typescript
// hooks/useAuth.ts
import { createContext, useContext, useEffect, useState } from 'react';
import { User } from '@supabase/supabase-js';
import { supabase } from '@/services/supabase/client';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 获取当前会话
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // 监听认证状态变化
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const signUp = async (email: string, password: string, name: string) => {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
    
    // 创建用户资料
    if (data.user) {
      await supabase.from('users').insert({
        id: data.user.id,
        email,
        name,
        role: 'student'
      });
    }
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
```

## 7. 安全与合规

### 7.1 数据安全
- 所有敏感数据加密存储
- 使用HTTPS传输
- 实施Row Level Security (RLS)
- 定期安全审计

### 7.2 未成年人保护
- COPPA合规
- 家长账户强制链接（13岁以下）
- 限制通信功能
- 家长监控面板

### 7.3 内容审核
- 自动内容过滤
- 举报机制
- 人工审核流程
- 违规内容处理

## 8. 性能优化

### 8.1 前端优化
- 代码分割和懒加载
- 图片优化和CDN
- 缓存策略
- 虚拟滚动（长列表）

### 8.2 后端优化
- 数据库查询优化
- 索引优化
- 连接池管理
- 缓存层（Redis）

### 8.3 实时性能
- WebSocket连接管理
- 消息队列
- 负载均衡

## 9. 测试策略

### 9.1 单元测试
```typescript
// __tests__/utils/creditCalculator.test.ts
import { calculateCreditBalance } from '@/utils/creditCalculator';

describe('Credit Calculator', () => {
  it('should calculate balance correctly', () => {
    const transactions = [
      { amount: 100, type: 'earn' },
      { amount: -50, type: 'spend' }
    ];
    expect(calculateCreditBalance(transactions)).toBe(50);
  });
});
```

### 9.2 集成测试
- API端点测试
- 数据库操作测试
- 第三方服务集成测试

### 9.3 E2E测试
- 使用Playwright/Cypress
- 关键用户流程测试
- 跨浏览器测试

## 10. 部署方案

### 10.1 前端部署
- **平台**: Vercel / Netlify
- **构建**: Vite生产构建
- **环境变量**: 通过平台配置
- **CDN**: 自动配置

### 10.2 后端部署
- **平台**: Supabase Cloud
- **数据库**: Supabase PostgreSQL
- **Edge Functions**: Supabase Edge Functions
- **存储**: Supabase Storage

### 10.3 CI/CD流程
```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build
      - run: npm run test
      - uses: vercel/action@v1
```

## 11. 监控与日志

### 11.1 错误监控
- Sentry集成
- 错误追踪
- 性能监控

### 11.2 分析
- Google Analytics / Plausible
- 用户行为分析
- 转化漏斗分析

### 11.3 日志
- 结构化日志
- 日志聚合（Logtail / Datadog）
- 实时告警

## 12. 开发流程

### 12.1 分支策略
- `main`: 生产环境
- `develop`: 开发环境
- `feature/*`: 功能分支
- `fix/*`: 修复分支

### 12.2 代码审查
- Pull Request必需
- 至少一人审查
- 自动化测试通过

### 12.3 版本管理
- Semantic Versioning
- Changelog维护
- 发布说明

## 13. 第三方服务集成

### 13.1 支付服务
- **Stripe**: 主要支付网关
- **PayPal**: 备选支付方式
- Webhook处理支付确认

### 13.2 视频通话服务
- **Agora.io**: 推荐方案
- **Daily.co**: 备选方案
- 录制功能集成

### 13.3 邮件服务
- **SendGrid** / **Resend**: 交易邮件
- 通知邮件
- 营销邮件（可选）

## 14. 未来扩展

### 14.1 移动应用
- React Native开发
- 共享业务逻辑
- 原生功能集成

### 14.2 AI功能
- 智能匹配推荐
- 自动内容审核
- 学习路径建议

### 14.3 国际化
- 多语言支持
- 时区处理
- 本地化支付

## 15. 附录

### 15.1 环境变量配置
```env
# .env.local
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key
VITE_AGORA_APP_ID=your_agora_app_id
VITE_SENTRY_DSN=your_sentry_dsn
```

### 15.2 依赖包清单（基于Figma项目）

```json
{
  "name": "Peer-to-Peer Tutoring Website",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "@jsr/supabase__supabase-js": "^2.49.8",
    "@supabase/supabase-js": "*",
    "@radix-ui/react-accordion": "^1.2.3",
    "@radix-ui/react-alert-dialog": "^1.1.6",
    "@radix-ui/react-aspect-ratio": "^1.1.2",
    "@radix-ui/react-avatar": "^1.1.3",
    "@radix-ui/react-checkbox": "^1.1.4",
    "@radix-ui/react-collapsible": "^1.1.3",
    "@radix-ui/react-context-menu": "^2.2.6",
    "@radix-ui/react-dialog": "^1.1.6",
    "@radix-ui/react-dropdown-menu": "^2.1.6",
    "@radix-ui/react-hover-card": "^1.1.6",
    "@radix-ui/react-label": "^2.1.2",
    "@radix-ui/react-menubar": "^1.1.6",
    "@radix-ui/react-navigation-menu": "^1.2.5",
    "@radix-ui/react-popover": "^1.1.6",
    "@radix-ui/react-progress": "^1.1.2",
    "@radix-ui/react-radio-group": "^1.2.3",
    "@radix-ui/react-scroll-area": "^1.2.3",
    "@radix-ui/react-select": "^2.1.6",
    "@radix-ui/react-separator": "^1.1.2",
    "@radix-ui/react-slider": "^1.2.3",
    "@radix-ui/react-slot": "^1.1.2",
    "@radix-ui/react-switch": "^1.1.3",
    "@radix-ui/react-tabs": "^1.1.3",
    "@radix-ui/react-toggle": "^1.1.2",
    "@radix-ui/react-toggle-group": "^1.1.2",
    "@radix-ui/react-tooltip": "^1.1.8",
    "class-variance-authority": "^0.7.1",
    "clsx": "*",
    "cmdk": "^1.1.1",
    "embla-carousel-react": "^8.6.0",
    "hono": "*",
    "input-otp": "^1.4.2",
    "lucide-react": "^0.487.0",
    "next-themes": "^0.4.6",
    "react": "^18.3.1",
    "react-day-picker": "^8.10.1",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.55.0",
    "react-resizable-panels": "^2.1.7",
    "recharts": "^2.15.2",
    "sonner": "^2.0.3",
    "tailwind-merge": "*",
    "vaul": "^1.1.2"
  },
  "devDependencies": {
    "@types/node": "^20.10.0",
    "@vitejs/plugin-react-swc": "^3.10.2",
    "vite": "6.3.5"
  },
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  }
}
```

### 15.3 核心功能实现状态

#### ✅ 已实现（基于Figma代码）
- ✅ 用户认证流程（Supabase Auth）
- ✅ 引导流程（OnboardingPage）
- ✅ 仪表盘页面（DashboardPage）
  - ✅ 双模式切换（学生/导师）
  - ✅ 实时会话提醒（5分钟前通知）
  - ✅ 通知系统（带未读计数）
  - ✅ 统计卡片展示
  - ✅ 即将开始的会话入口
- ✅ 会话页面（SessionPage）
  - ✅ 会话列表展示
  - ✅ 会话详情
  - ⚠️ 视频通话界面（UI已实现，WebRTC待集成）
  - ⚠️ 白板界面（UI已实现，协作功能待集成）
- ✅ 科目系统（constants/subjects.ts）
  - ✅ 10个科目分类
  - ✅ 150+科目选项
  - ✅ 热门科目列表

#### ⚠️ 部分实现
- ⚠️ 视频通话功能（UI完成，WebRTC集成待完成）
- ⚠️ 白板协作功能（UI完成，实时协作待完成）
- ⚠️ 支付系统（待实现）
- ⚠️ 文件上传（Supabase Storage配置待完成）

#### ❌ 待实现
- ❌ WebRTC视频通话集成
- ❌ 实时白板协作（tldraw/Excalidraw）
- ❌ 支付网关集成（Stripe/PayPal）
- ❌ 邮件通知系统
- ❌ 学习伙伴匹配算法
- ❌ 问责工具完整实现

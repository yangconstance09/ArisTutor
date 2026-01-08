# 如何在Supabase Dashboard中查看数据库表

## 📍 项目信息

- **项目名称**: Peer-to-Peer Tutoring Website
- **项目ID**: `ldaqeniugiyvtyiphmih`
- **项目URL**: https://ldaqeniugiyvtyiphmih.supabase.co

---

## 🔍 查看数据库表的步骤

### 方法1: 通过Table Editor（推荐）

1. **登录Supabase Dashboard**
   - 访问 https://supabase.com/dashboard
   - 选择项目 "Peer-to-Peer Tutoring Website"

2. **打开Table Editor**
   - 在左侧边栏，点击 **"Table Editor"** 图标（表格图标）
   - 或者直接访问：https://supabase.com/dashboard/project/ldaqeniugiyvtyiphmih/editor

3. **查看所有表**
   你应该能看到以下7个表：

   | 表名 | 说明 | 行数 |
   |------|------|------|
   | `sessions` | 会话表 | 0 |
   | `notifications` | 通知表 | 0 |
   | `credits` | 信用账户表 | 0 |
   | `credit_transactions` | 信用交易记录表 | 0 |
   | `subjects` | 科目表 | 0 |
   | `user_subjects` | 用户科目关联表 | 0 |
   | `kv_store_19aec8df` | Edge Function存储表 | 11 |

### 方法2: 通过SQL Editor查看

1. **打开SQL Editor**
   - 在左侧边栏，点击 **"SQL Editor"** 图标
   - 或者访问：https://supabase.com/dashboard/project/ldaqeniugiyvtyiphmih/sql

2. **运行查询**
   ```sql
   -- 查看所有表
   SELECT table_name 
   FROM information_schema.tables 
   WHERE table_schema = 'public'
   ORDER BY table_name;
   ```

3. **查看表结构**
   ```sql
   -- 查看sessions表结构
   SELECT column_name, data_type, is_nullable
   FROM information_schema.columns
   WHERE table_name = 'sessions'
   ORDER BY ordinal_position;
   ```

### 方法3: 通过Database查看

1. **打开Database页面**
   - 在左侧边栏，点击 **"Database"** 图标
   - 或者访问：https://supabase.com/dashboard/project/ldaqeniugiyvtyiphmih/database/tables

2. **查看Tables标签**
   - 点击 **"Tables"** 标签
   - 你会看到所有表的列表

---

## 📊 已创建的表详情

### 1. sessions（会话表）
**用途**: 存储所有会话信息

**主要字段**:
- `id` - UUID主键
- `student_id` - 学生ID
- `tutor_id` - 导师ID
- `subject` - 科目
- `session_type` - 会话类型（instant/scheduled/group）
- `status` - 状态（pending/accepted/in_progress/completed/cancelled）
- `scheduled_start_time` - 计划开始时间
- `price` - 价格（信用）
- `recording_url` - 录制URL

**查看方式**: Table Editor → 点击 `sessions` 表

### 2. notifications（通知表）
**用途**: 存储用户通知

**主要字段**:
- `id` - UUID主键
- `user_id` - 用户ID
- `type` - 通知类型
- `title` - 标题
- `message` - 消息内容
- `read` - 是否已读

**查看方式**: Table Editor → 点击 `notifications` 表

### 3. credits（信用账户表）
**用途**: 存储用户信用余额

**主要字段**:
- `id` - UUID主键
- `user_id` - 用户ID（唯一）
- `balance` - 当前余额
- `total_earned` - 总收入
- `total_spent` - 总支出

**查看方式**: Table Editor → 点击 `credits` 表

### 4. credit_transactions（信用交易记录表）
**用途**: 记录所有信用交易

**主要字段**:
- `id` - UUID主键
- `user_id` - 用户ID
- `amount` - 交易金额
- `transaction_type` - 交易类型
- `status` - 状态

**查看方式**: Table Editor → 点击 `credit_transactions` 表

### 5. subjects（科目表）
**用途**: 存储科目信息

**主要字段**:
- `id` - UUID主键
- `name` - 科目名称
- `category` - 分类
- `level` - 级别
- `difficulty` - 难度

**查看方式**: Table Editor → 点击 `subjects` 表

### 6. user_subjects（用户科目关联表）
**用途**: 关联用户和科目

**主要字段**:
- `id` - UUID主键
- `user_id` - 用户ID
- `subject_name` - 科目名称
- `verified` - 是否验证
- `can_tutor` - 是否可以辅导
- `tutor_price_per_session` - 每节课价格

**查看方式**: Table Editor → 点击 `user_subjects` 表

---

## 🔐 查看RLS策略（Row Level Security）

### 步骤：
1. **打开Database页面**
   - 左侧边栏 → **"Database"**

2. **选择表**
   - 点击任意表（如 `sessions`）

3. **查看Policies标签**
   - 在表详情页面，点击 **"Policies"** 标签
   - 你会看到所有RLS策略

### 已配置的策略：

**sessions表**:
- ✅ Users can view their own sessions
- ✅ Users can create sessions
- ✅ Users can update their own sessions

**notifications表**:
- ✅ Users can view their own notifications
- ✅ Users can update their own notifications

**credits表**:
- ✅ Users can view their own credits
- ✅ Users can update their own credits

**credit_transactions表**:
- ✅ Users can view their own transactions

**user_subjects表**:
- ✅ Users can manage their own subjects

---

## 📝 查看迁移记录

### 步骤：
1. **打开Database页面**
   - 左侧边栏 → **"Database"**

2. **点击Migrations标签**
   - 你会看到所有已执行的迁移：
     - `create_sessions_table`
     - `create_notifications_table`
     - `create_credits_tables`
     - `create_subjects_tables`
     - `enable_rls_policies`
     - `fix_security_and_performance_issues`

---

## 🧪 测试查询数据

### 在SQL Editor中运行：

```sql
-- 1. 查看所有表
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;

-- 2. 查看sessions表结构
\d sessions

-- 3. 查看RLS策略
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- 4. 查看索引
SELECT 
  tablename,
  indexname,
  indexdef
FROM pg_indexes
WHERE schemaname = 'public'
ORDER BY tablename;
```

---

## ⚠️ 如果看不到表

### 可能的原因：

1. **选择了错误的项目**
   - 确认项目名称是 "Peer-to-Peer Tutoring Website"
   - 项目ID: `ldaqeniugiyvtyiphmih`

2. **权限问题**
   - 确认你是项目的Owner或Collaborator
   - 检查你的账户权限

3. **浏览器缓存**
   - 尝试刷新页面（Cmd+R 或 Ctrl+R）
   - 清除浏览器缓存

4. **查看方式不对**
   - 确保点击的是 **"Table Editor"** 而不是其他页面
   - 表在 `public` schema中，不是其他schema

---

## 🔗 快速链接

- **Table Editor**: https://supabase.com/dashboard/project/ldaqeniugiyvtyiphmih/editor
- **SQL Editor**: https://supabase.com/dashboard/project/ldaqeniugiyvtyiphmih/sql
- **Database Tables**: https://supabase.com/dashboard/project/ldaqeniugiyvtyiphmih/database/tables
- **Migrations**: https://supabase.com/dashboard/project/ldaqeniugiyvtyiphmih/database/migrations

---

## 📞 需要帮助？

如果仍然看不到表，请：
1. 截图Table Editor页面
2. 检查项目ID是否正确
3. 确认你登录的是正确的Supabase账户

---

**最后更新**: 2025-01-02

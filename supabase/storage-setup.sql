-- Supabase Storage 配置脚本
-- 创建必要的存储桶和访问策略

-- ============================================
-- 1. 创建存储桶
-- ============================================

-- 用户头像
INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

-- 验证文档（学生证、成绩单等）
INSERT INTO storage.buckets (id, name, public)
VALUES ('verification-docs', 'verification-docs', false)
ON CONFLICT (id) DO NOTHING;

-- 会话录制
INSERT INTO storage.buckets (id, name, public)
VALUES ('session-recordings', 'session-recordings', false)
ON CONFLICT (id) DO NOTHING;

-- 笔记文件
INSERT INTO storage.buckets (id, name, public)
VALUES ('notes', 'notes', false)
ON CONFLICT (id) DO NOTHING;

-- 笔记预览（公开）
INSERT INTO storage.buckets (id, name, public)
VALUES ('note-previews', 'note-previews', true)
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- 2. 头像存储策略
-- ============================================

-- 允许用户上传自己的头像
CREATE POLICY "Users can upload their own avatar"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'avatars' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- 允许用户更新自己的头像
CREATE POLICY "Users can update their own avatar"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'avatars' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- 允许用户删除自己的头像
CREATE POLICY "Users can delete their own avatar"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'avatars' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- 所有人可以查看头像（公开）
CREATE POLICY "Anyone can view avatars"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'avatars');

-- ============================================
-- 3. 验证文档存储策略
-- ============================================

-- 允许用户上传自己的验证文档
CREATE POLICY "Users can upload their own verification docs"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'verification-docs' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- 用户可以查看自己的验证文档
CREATE POLICY "Users can view their own verification docs"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'verification-docs' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- 管理员可以查看所有验证文档（需要在 users 表中添加 is_admin 字段）
-- CREATE POLICY "Admins can view all verification docs"
-- ON storage.objects FOR SELECT
-- TO authenticated
-- USING (
--   bucket_id = 'verification-docs' AND
--   EXISTS (
--     SELECT 1 FROM public.users
--     WHERE id = auth.uid() AND is_admin = true
--   )
-- );

-- ============================================
-- 4. 会话录制存储策略
-- ============================================

-- 系统可以上传会话录制（通过 service role）
CREATE POLICY "Service role can upload session recordings"
ON storage.objects FOR INSERT
TO service_role
WITH CHECK (bucket_id = 'session-recordings');

-- 会话参与者可以查看录制
CREATE POLICY "Session participants can view recordings"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'session-recordings' AND
  EXISTS (
    SELECT 1 FROM public.sessions
    WHERE 
      id::text = (storage.foldername(name))[1] AND
      (student_id = auth.uid() OR tutor_id = auth.uid())
  )
);

-- 未成年人的家长可以查看录制
CREATE POLICY "Parents can view their child's session recordings"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'session-recordings' AND
  EXISTS (
    SELECT 1 FROM public.sessions s
    JOIN public.users u ON (s.student_id = u.id OR s.tutor_id = u.id)
    WHERE 
      s.id::text = (storage.foldername(name))[1] AND
      u.parent_id = auth.uid()
  )
);

-- ============================================
-- 5. 笔记文件存储策略
-- ============================================

-- 允许用户上传笔记
CREATE POLICY "Users can upload notes"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'notes' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- 笔记作者可以查看自己的笔记
CREATE POLICY "Note authors can view their notes"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'notes' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- 购买者可以查看已购买的笔记
CREATE POLICY "Purchasers can view purchased notes"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'notes' AND
  EXISTS (
    SELECT 1 FROM public.note_purchases np
    JOIN public.notes n ON np.note_id = n.id
    WHERE 
      np.user_id = auth.uid() AND
      n.file_path = name
  )
);

-- ============================================
-- 6. 笔记预览存储策略
-- ============================================

-- 允许用户上传笔记预览
CREATE POLICY "Users can upload note previews"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'note-previews' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- 所有人可以查看笔记预览（公开）
CREATE POLICY "Anyone can view note previews"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'note-previews');

-- ============================================
-- 7. 文件大小限制
-- ============================================

-- 头像: 最大 5MB
-- 验证文档: 最大 10MB
-- 会话录制: 最大 500MB
-- 笔记: 最大 50MB
-- 笔记预览: 最大 5MB

-- 注意: 文件大小限制需要在应用层或通过 Supabase Dashboard 配置

-- ============================================
-- 8. 辅助函数
-- ============================================

-- 获取文件的公开 URL（用于头像和预览）
CREATE OR REPLACE FUNCTION get_public_url(bucket_name text, file_path text)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN format(
    'https://%s/storage/v1/object/public/%s/%s',
    current_setting('app.settings.supabase_url', true),
    bucket_name,
    file_path
  );
END;
$$;

-- 获取文件的签名 URL（用于私有文件，24小时有效）
CREATE OR REPLACE FUNCTION get_signed_url(bucket_name text, file_path text)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  signed_url text;
BEGIN
  -- 这需要通过 Supabase 客户端 SDK 实现
  -- 这里只是一个占位函数
  RETURN null;
END;
$$;

-- ============================================
-- 完成！
-- ============================================

-- 执行此脚本后，你的 Supabase Storage 就配置完成了
-- 可以通过 Supabase Dashboard 验证存储桶是否创建成功

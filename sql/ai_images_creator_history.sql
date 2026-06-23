-- 1. 创建生成历史记录表
CREATE TABLE IF NOT EXISTS public.ai_images_creator_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  prompt TEXT NOT NULL,
  image_urls JSONB NOT NULL,  -- 存储4张图片的URL数组
  model VARCHAR(255) DEFAULT 'qwen-image-2.0-pro-2026-04-22',
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 2. 启用 RLS
ALTER TABLE public.ai_images_creator_history ENABLE ROW LEVEL SECURITY;

-- 3. 用户只能查看自己的历史记录
CREATE POLICY "Users can view own history"
  ON public.ai_images_creator_history
  FOR SELECT
  USING (auth.uid() = user_id);

-- 4. 用户只能插入自己的历史记录
CREATE POLICY "Users can insert own history"
  ON public.ai_images_creator_history
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 5. 用户只能删除自己的历史记录
CREATE POLICY "Users can delete own history"
  ON public.ai_images_creator_history
  FOR DELETE
  USING (auth.uid() = user_id);

-- 6. 创建索引以提高查询性能
CREATE INDEX IF NOT EXISTS idx_history_user_id ON public.ai_images_creator_history(user_id);
CREATE INDEX IF NOT EXISTS idx_history_created_at ON public.ai_images_creator_history(created_at DESC);

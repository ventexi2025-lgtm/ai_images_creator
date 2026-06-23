-- 1. 创建用户点数表
CREATE TABLE IF NOT EXISTS public.ai_images_creator_credits (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  credits INTEGER NOT NULL DEFAULT 0 CHECK (credits >= 0),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 2. 启用 RLS (Row Level Security)
ALTER TABLE public.ai_images_creator_credits ENABLE ROW LEVEL SECURITY;

-- 3. 用户只能查看自己的点数
CREATE POLICY "Users can view own credits"
  ON public.ai_images_creator_credits
  FOR SELECT
  USING (auth.uid() = user_id);

-- 4. 只有服务角色可以更新点数（通过后端 API）
CREATE POLICY "Service role can manage credits"
  ON public.ai_images_creator_credits
  FOR ALL
  USING (auth.role() = 'service_role');

-- 5. 创建更新 updated_at 的触发器函数
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_credits_updated_at
  BEFORE UPDATE ON public.ai_images_creator_credits
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- 6. 创建新用户时自动赠送 5 点数的触发器函数
CREATE OR REPLACE FUNCTION public.handle_new_user_credits()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.ai_images_creator_credits (user_id, credits)
  VALUES (NEW.id, 5);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 7. 创建触发器：用户注册时自动执行
CREATE OR REPLACE TRIGGER on_auth_user_created_give_credits
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user_credits();

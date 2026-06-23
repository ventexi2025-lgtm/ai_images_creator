import { NextResponse } from "next/server";
import { createClient, createServiceClient } from "@/lib/supabase/server";

export async function GET() {
  // 匿名客户端：仅用于获取当前登录用户身份
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  // Service Role 客户端：查询历史记录
  const serviceClient = createServiceClient();

  const { data, error } = await serviceClient
    .from("ai_images_creator_history")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("获取历史记录失败:", error);
    return NextResponse.json({ error: "获取历史记录失败" }, { status: 500 });
  }

  return NextResponse.json({ history: data ?? [] });
}

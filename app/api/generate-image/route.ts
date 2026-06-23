import { NextRequest, NextResponse } from "next/server";
import { createClient, createServiceClient } from "@/lib/supabase/server";

const MODEL_NAME = "qwen-image-2.0-pro-2026-04-22";

export async function POST(request: NextRequest) {
  // 匿名客户端：仅用于获取当前登录用户身份
  const supabase = await createClient();

  // 1. 获取当前用户
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  const userId = user.id;

  // Service Role 客户端：用于所有数据库操作（扣点、退点、写入历史）
  const serviceClient = createServiceClient();

  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json({ error: "提示词不能为空" }, { status: 400 });
    }

    // 2. 扣除点数
    const { data: creditsData, error: deductError } = await serviceClient.rpc(
      "deduct_credit",
      { p_user_id: userId }
    );

    if (deductError) {
      console.error("扣除点数失败:", JSON.stringify(deductError));
      return NextResponse.json(
        { error: `扣除点数失败: ${deductError.message || deductError.code || "未知错误"}` },
        { status: 500 }
      );
    }

    // deduct_credit 返回 boolean，false 表示点数不足
    if (creditsData === false) {
      return NextResponse.json({ error: "点数不足，请充值" }, { status: 402 });
    }

    // 3. 调用 AI 生成图片
    const apiKey = process.env.QWEN_API_KEY;
    if (!apiKey) {
      // 退点数
      await serviceClient.rpc("add_credit", { p_user_id: userId });
      return NextResponse.json({ error: "API Key 未配置" }, { status: 500 });
    }

    const response = await fetch(
      "https://dashscope.aliyuncs.com/api/v1/services/aigc/multimodal-generation/generation",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: MODEL_NAME,
          input: {
            messages: [
              {
                role: "user",
                content: [{ text: prompt }],
              },
            ],
          },
          parameters: {
            n: 4,
            size: "1024*1024",
            prompt_extend: true,
            watermark: false,
          },
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      // 生成失败，退还点数
      await serviceClient.rpc("add_credit", { p_user_id: userId });
      return NextResponse.json(
        { error: data.message || "生成失败" },
        { status: response.status }
      );
    }

    // 提取所有图片 URL
    const images: string[] = [];
    if (data.output?.choices) {
      for (const choice of data.output.choices) {
        if (choice.message?.content) {
          for (const item of choice.message.content) {
            if (item.image) {
              images.push(item.image);
            }
          }
        }
      }
    }

    // 4. 保存生成历史
    const { error: historyError } = await serviceClient
      .from("ai_images_creator_history")
      .insert({
        user_id: userId,
        prompt: prompt.trim(),
        image_urls: images,
        model: MODEL_NAME,
      });

    if (historyError) {
      console.error("保存历史记录失败:", historyError);
      // 不影响主流程，图片已生成成功
    }

    return NextResponse.json({ images });
  } catch (error) {
    console.error("生成图片失败:", error);

    // 尝试退还点数
    try {
      await serviceClient.rpc("add_credit", { p_user_id: userId });
    } catch (refundError) {
      console.error("退还点数失败:", refundError);
    }

    return NextResponse.json({ error: "服务器内部错误" }, { status: 500 });
  }
}

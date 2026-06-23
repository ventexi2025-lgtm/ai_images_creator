import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json({ error: "提示词不能为空" }, { status: 400 });
    }

    const apiKey = process.env.QWEN_API_KEY;
    if (!apiKey) {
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
          model: "qwen-image-2.0-pro-2026-04-22",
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

    return NextResponse.json({ images });
  } catch (error) {
    console.error("生成图片失败:", error);
    return NextResponse.json({ error: "服务器内部错误" }, { status: 500 });
  }
}

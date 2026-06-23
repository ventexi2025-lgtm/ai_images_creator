"use client";

import { MoveRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

function Hero() {
  return (
    <div className="w-full py-20 lg:py-40">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-8 items-center md:grid-cols-2">
          <div className="flex gap-4 flex-col">
            <div>
              <Badge variant="outline">AI 驱动 · 全新上线</Badge>
            </div>
            <div className="flex gap-4 flex-col">
              <h1 className="text-5xl md:text-7xl max-w-lg tracking-tighter text-left font-regular">
                一句话，
                <br />
                生成你想要的图片
              </h1>
              <p className="text-xl leading-relaxed tracking-tight text-muted-foreground max-w-md text-left">
                无需复杂操作，只需输入文字描述，AI 即刻为你创作精美图片。支持多种风格，让你的创意无限释放。
              </p>
            </div>
            <div className="flex flex-row gap-4">
              <a href="/sign-in">
                <Button size="lg" className="gap-2">
                  立即创作 <Sparkles className="w-4 h-4" />
                </Button>
              </a>
              <a href="/learn-more">
                <Button size="lg" className="gap-2" variant="outline">
                  了解更多 <MoveRight className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div className="bg-muted rounded-md aspect-square overflow-hidden">
              <img
                src="/images/feat_01.jpg"
                alt="AI 生成示例"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-muted rounded-md row-span-2 overflow-hidden">
              <img
                src="/images/feat_02.jpg"
                alt="AI 生成示例"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-muted rounded-md aspect-square overflow-hidden">
              <img
                src="/images/feat_03.jpg"
                alt="AI 生成示例"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Hero };

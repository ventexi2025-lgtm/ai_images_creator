"use client";

import { useState } from "react";
import { ImageIcon, Coins, Plus, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ProtectedPage() {
  const [prompt, setPrompt] = useState("");
  const points = 5;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 lg:py-12">
      {/* Prompt Input Area */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold tracking-tight mb-6">AI 图片生成</h1>
        {/* Input Row */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Input
              placeholder="请输入你的提示词，描述你想要生成的图片..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="h-12 pr-4 text-base"
            />
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-700 flex-shrink-0">
              <Coins className="w-4 h-4" />
              <span className="text-sm font-semibold whitespace-nowrap">{points} 点</span>
            </div>
            <Button variant="outline" size="default" className="h-10 gap-1.5 flex-shrink-0">
              <Plus className="w-4 h-4" />
              充值
            </Button>
          </div>
        </div>
        {/* Generate Button - full width below */}
        <div className="mt-4">
          <Button size="lg" className="gap-2 w-full h-12">
            <Send className="w-4 h-4" />
            生成
          </Button>
        </div>
      </div>

      {/* Image Gallery */}
      <div>
        <h2 className="text-lg font-semibold mb-4">生成结果</h2>
        <div className="max-w-sm mx-auto">
          <PlaceholderCard />
        </div>
      </div>
    </div>
  );
}

function PlaceholderCard() {
  return (
    <Card className="border-dashed border-muted-foreground/30 hover:border-muted-foreground/50 transition-colors">
      <CardContent className="p-6 flex flex-col items-center justify-center min-h-[240px] text-center">
        <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4">
          <ImageIcon className="w-7 h-7 text-muted-foreground/50" />
        </div>
        <p className="text-sm text-muted-foreground font-medium">
          暂无作品
        </p>
        <p className="text-xs text-muted-foreground/60 mt-1">
          输入提示词，生成你的第一张图片
        </p>
      </CardContent>
    </Card>
  );
}

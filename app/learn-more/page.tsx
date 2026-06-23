import {
  Sparkles,
  Zap,
  Palette,
  Share2,
  Layers,
  Shield,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Sparkles,
    title: "AI 智能生成",
    desc: "输入文字描述，AI 即刻为你创作精美图片，支持中英文提示词。",
  },
  {
    icon: Zap,
    title: "极速出图",
    desc: "秒级响应，无需等待。你的创意从想法到成图，只需一瞬间。",
  },
  {
    icon: Palette,
    title: "多风格支持",
    desc: "写实、插画、动漫、油画、3D 渲染……十余种风格随心切换。",
  },
  {
    icon: Layers,
    title: "批量生成",
    desc: "支持同时生成多张图片，一次输入，多种方案供你选择。",
  },
  {
    icon: Shield,
    title: "安全可靠",
    desc: "图片加密存储，保护你的创作隐私。你的作品，只有你能访问。",
  },
  {
    icon: Share2,
    title: "一键分享",
    desc: "生成后可直接下载高清原图，或一键分享到社交平台。",
  },
];

const steps = [
  {
    step: "01",
    title: "输入描述",
    desc: "用文字描述你想要的图片内容、风格和细节",
  },
  {
    step: "02",
    title: "选择风格",
    desc: "从多种风格中挑选你喜欢的艺术风格",
  },
  {
    step: "03",
    title: "一键生成",
    desc: "点击生成，AI 在数秒内为你创作精美图片",
  },
  {
    step: "04",
    title: "下载分享",
    desc: "保存高清图片到本地，或直接分享给朋友",
  },
];

const highlights = [
  "基于最新 AI 大模型，生成质量业界领先",
  "支持 1024×1024 及以上分辨率输出",
  "每日免费额度，注册即用",
  "持续更新风格库，每周都有新惊喜",
];

export default function LearnMorePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="outline" className="mb-6">
            探索更多
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            了解 AI Images Creator
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            一款基于人工智能的图片生成工具，让每个人都能轻松将想象力转化为视觉作品。
            无需设计基础，无需复杂操作。
          </p>
          <div className="mt-8">
            <a href="/sign-in">
              <Button size="lg" className="gap-2">
                免费开始使用 <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 pb-20 lg:pb-28">
        <div className="mx-auto max-w-2xl text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            强大功能，简单操作
          </h2>
          <p className="text-muted-foreground">
            我们提供的一切，都为了让创作变得更简单
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="border-muted/60 hover:border-primary/30 transition-colors duration-200"
            >
              <CardContent className="p-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-muted/40">
        <div className="container mx-auto px-4 py-20 lg:py-28">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              三步开始创作
            </h2>
            <p className="text-muted-foreground">
              从想法到作品，只需简单几步
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {steps.map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                  {item.step}
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="container mx-auto px-4 py-20 lg:py-28">
        <div className="mx-auto max-w-2xl text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            为什么选择我们
          </h2>
          <p className="text-muted-foreground">
            我们不断打磨产品，只为给你最好的创作体验
          </p>
        </div>
        <div className="max-w-lg mx-auto space-y-4">
          {highlights.map((item) => (
            <div key={item} className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
              <span className="text-sm">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-muted/40">
        <div className="container mx-auto px-4 py-20 lg:py-24">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              准备好开始创作了吗？
            </h2>
            <p className="text-muted-foreground mb-8">
              免费注册，即刻体验 AI 图片生成的魅力
            </p>
            <a href="/sign-in">
              <Button size="lg" className="gap-2">
                <Sparkles className="w-4 h-4" />
                立即创作
              </Button>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

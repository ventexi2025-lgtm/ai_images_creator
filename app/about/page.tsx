import { Sparkles, Zap, Palette, Share2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Sparkles,
    title: "AI 智能生成",
    desc: "基于先进的 AI 模型，只需输入文字描述，即可生成高质量图片。",
  },
  {
    icon: Zap,
    title: "极速出图",
    desc: "秒级响应，无需等待，让你的创意快速落地。",
  },
  {
    icon: Palette,
    title: "多风格支持",
    desc: "支持写实、插画、动漫、油画等多种风格，满足不同场景需求。",
  },
  {
    icon: Share2,
    title: "一键分享",
    desc: "生成后可直接下载或分享到社交平台，与朋友分享你的创作。",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-20 lg:py-32">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            关于我们
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            我们致力于用 AI 技术让每个人都能轻松创作出令人惊叹的视觉内容。
            无需设计经验，只需你的想象力。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {features.map((feature) => (
            <Card key={feature.title} className="border-muted/60">
              <CardContent className="p-6 flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20 text-center max-w-xl mx-auto">
          <p className="text-sm text-muted-foreground">
            2026 AI Images Creator. Built with Next.js, Supabase & shadcn/ui.
          </p>
        </div>
      </div>
    </main>
  );
}

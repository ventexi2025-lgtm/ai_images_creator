import { Mail, MessageCircle, HelpCircle, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const supportItems = [
  {
    icon: BookOpen,
    title: "使用指南",
    desc: "查看详细的使用文档和教程，快速上手文生图功能。",
  },
  {
    icon: HelpCircle,
    title: "常见问题",
    desc: "浏览常见问题解答，找到你遇到的疑问的答案。",
  },
  {
    icon: MessageCircle,
    title: "在线反馈",
    desc: "有任何建议或想法？我们很乐意倾听你的声音。",
  },
  {
    icon: Mail,
    title: "邮件联系",
    desc: "发送邮件至 support@example.com，我们将在 24 小时内回复。",
  },
];

export default function SupportPage() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-20 lg:py-32">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            帮助与支持
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            无论你遇到任何问题，我们都在这里帮助你。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {supportItems.map((item) => (
            <Card key={item.title} className="border-muted/60">
              <CardContent className="p-6 flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-6">还有其他问题？直接联系我们</p>
          <Button size="lg">
            <Mail className="w-4 h-4 mr-2" />
            发送邮件
          </Button>
        </div>
      </div>
    </main>
  );
}

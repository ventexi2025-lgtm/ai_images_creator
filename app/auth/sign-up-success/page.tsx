import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">
                注册成功！
              </CardTitle>
              <CardDescription>请查看邮箱确认账号</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center">
                你已成功注册。请检查邮箱并点击确认链接完成验证后即可登录。
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

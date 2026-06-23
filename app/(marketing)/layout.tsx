import { FloatingHeader } from "@/components/floating-header";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <FloatingHeader />
      {children}
    </>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "笔达 - AI 资料代写 · 2小时内交稿 · 3.8元起",
  description:
    "申请书、工作总结、简历、PPT、投诉文案、沟通话术，AI 直出，快速低价。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

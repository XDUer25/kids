import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "罗山县天蓝蓝幼儿园 | 科学与艺术共生的童年",
  description:
    "罗山县天蓝蓝幼儿园官网，展示园所简介、教育理念、课程特色、园所保障、招生收费、作息时间和联系方式。",
  keywords: ["罗山县天蓝蓝幼儿园", "罗山幼儿园", "幼儿园招生", "天湖大道幼儿园", "信阳幼儿园"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}

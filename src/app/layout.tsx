import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EnglishReader - 语境学英语",
  description: "通过40篇文章掌握4000个四级核心词汇",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}

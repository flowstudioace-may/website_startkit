import type { Metadata } from "next";
import "./globals.css";

// 브라우저 탭과 검색 결과에 보이는 이름·설명이에요. 내 서비스에 맞게 바꿔 주세요.
export const metadata: Metadata = {
  title: "나만의 MVP",
  description: "허들링 클럽 \"나만의 MVP 만들고 홍보하기\" 스타터 템플릿",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

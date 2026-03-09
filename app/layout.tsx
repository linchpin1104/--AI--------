import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "테크랩 AI 자동화 솔루션 | 반복 업무, AI가 대신합니다",
  description:
    "테크랩의 AI 자동화 솔루션으로 반복 업무를 제거하고 실무진의 생산성을 즉시 높이세요. 무료 맞춤 컨설팅 신청 가능.",
  keywords: [
    "AI 자동화",
    "업무 자동화",
    "RPA",
    "AI 솔루션",
    "테크랩",
    "생산성",
  ],
  openGraph: {
    title: "테크랩 AI 자동화 솔루션",
    description: "반복 업무, 이제 AI가 대신합니다",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="scroll-smooth">
      <body className="bg-dark-900 text-white antialiased">{children}</body>
    </html>
  );
}
"use client";

import { ArrowRight, ChevronDown, Zap, BarChart2, Shield } from "lucide-react";

export function HeroSection() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const badges = [
    { icon: Zap, label: "즉시 도입 가능" },
    { icon: BarChart2, label: "ROI 6개월 내 회수" },
    { icon: Shield, label: "기존 시스템 연동" },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      aria-label="히어로 섹션"
    >
      {/* 배경 그라데이션 */}
      <div
        className="absolute inset-0 bg-hero-gradient pointer-events-none"
        aria-hidden="true"
      />

      {/* 배경 격자 패턴 */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      {/* 글로우 오브 */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none animate-pulse-slow"
        style={{
          background:
            "radial-gradient(circle, rgba(79,110,247,0.8) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* 콘텐츠 */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* 뱃지 */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-500/10 border border-brand-500/30 rounded-full text-brand-400 text-sm font-medium mb-8">
          <span
            className="w-2 h-2 bg-brand-400 rounded-full animate-pulse"
            aria-hidden="true"
          />
          AI 자동화 솔루션 — 지금 바로 시작하세요
        </div>

        {/* 메인 헤드라인 */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6">
          반복 업무,
          <br />
          <span className="text-gradient">이제 AI가 대신합니다</span>
        </h1>

        {/* 서브타이틀 */}
        <p className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto mb-10">
          실무자 3명분 리소스를 즉시 확보하세요.
          <br className="hidden sm:block" />
          테크랩의 AI 자동화 솔루션은 귀사의 반복 업무를 분석하고,
          <br className="hidden sm:block" />
          빠르게 자동화 파이프라인을 구축합니다.
        </p>

        {/* CTA 버튼 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-14">
          <button
            onClick={() => handleScroll("#contact")}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-cta-gradient hover:opacity-90 text-white text-base font-bold rounded-xl shadow-lg shadow-brand-500/25 transition-all duration-200 hover:shadow-brand-500/40 hover:scale-[1.02] active:scale-[0.98]"
            aria-label="무료 맞춤 컨설팅 신청하기"
          >
            무료 맞춤 컨설팅 신청하기
            <ArrowRight
              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
              aria-hidden="true"
            />
          </button>
          <button
            onClick={() => handleScroll("#value")}
            className="inline-flex items-center gap-2 px-6 py-4 text-gray-300 hover:text-white text-base font-medium transition-colors duration-200"
            aria-label="서비스 소개 보기"
          >
            서비스 소개 보기
          </button>
        </div>

        {/* 핵심 지표 배지 */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          role="list"
          aria-label="주요 특징"
        >
          {badges.map(({ icon: Icon, label }) => (
            <div
              key={label}
              role="listitem"
              className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300"
            >
              <Icon
                className="w-4 h-4 text-brand-400"
                aria-hidden="true"
              />
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* 스크롤 유도 */}
      <button
        onClick={() => handleScroll("#value")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-500 hover:text-gray-300 transition-colors"
        aria-label="아래로 스크롤"
      >
        <span className="text-xs">스크롤</span>
        <ChevronDown
          className="w-5 h-5 animate-bounce"
          aria-hidden="true"
        />
      </button>
    </section>
  );
}
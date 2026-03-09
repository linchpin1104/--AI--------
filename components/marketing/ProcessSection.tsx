import {
  Search,
  Layers,
  Settings,
  LifeBuoy,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Search,
    title: "진단",
    subtitle: "무료 업무 분석",
    description:
      "현재 반복 업무의 유형과 볼륨을 무료로 분석합니다. 어떤 업무를 자동화할 수 있는지, 예상 절감 효과는 얼마인지 명확하게 파악합니다.",
    duration: "1~2일",
    output: "자동화 적합성 리포트",
  },
  {
    step: "02",
    icon: Layers,
    title: "설계",
    subtitle: "파이프라인 설계",
    description:
      "자동화 대상 업무를 선정하고 최적의 파이프라인을 설계합니다. 기존 시스템과의 연동 방식, 예외 처리 로직까지 세밀하게 기획합니다.",
    duration: "3~5일",
    output: "자동화 설계 명세서",
  },
  {
    step: "03",
    icon: Settings,
    title: "구축",
    subtitle: "시스템 세팅",
    description:
      "설계된 파이프라인을 실제 업무 환경에 구축합니다. 기존 운영에 영향 없이 단계적으로 적용하며, 충분한 테스트 후 정식 가동합니다.",
    duration: "1~2주",
    output: "자동화 시스템 가동",
  },
  {
    step: "04",
    icon: LifeBuoy,
    title: "운영",
    subtitle: "지속 지원",
    description:
      "가동 후에도 실시간 모니터링과 즉각적인 오류 대응을 제공합니다. 업무 변화에 맞게 지속적으로 파이프라인을 개선해 드립니다.",
    duration: "상시",
    output: "월간 성과 리포트",
  },
];

export function ProcessSection() {
  return (
    <section
      id="process"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-dark-800/50"
      aria-labelledby="process-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* 섹션 헤더 */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full text-brand-400 text-sm font-medium mb-4">
            도입 프로세스
          </span>
          <h2
            id="process-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4"
          >
            4단계로 완성되는{" "}
            <span className="text-gradient">자동화 여정</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            복잡한 기술 도입, 테크랩이 처음부터 끝까지 함께합니다
          </p>
        </div>

        {/* 프로세스 카드 */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative"
          role="list"
          aria-label="도입 단계"
        >
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={step.step} className="relative" role="listitem">
                {/* 연결선 (데스크톱) */}
                {idx < steps.length - 1 && (
                  <div
                    className="hidden lg:flex absolute top-12 left-[calc(100%-12px)] w-6 items-center justify-center z-10"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-4 h-4 text-brand-500/50" />
                  </div>
                )}

                <article className="glass-card rounded-2xl p-6 border border-white/10 hover:border-brand-500/30 transition-all duration-300 h-full flex flex-col">
                  {/* 스텝 번호 + 아이콘 */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-12 h-12 bg-brand-500/10 border border-brand-500/20 rounded-xl flex items-center justify-center">
                      <Icon
                        className="w-6 h-6 text-brand-400"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="text-4xl font-black text-white/5 select-none">
                      {step.step}
                    </span>
                  </div>

                  {/* 내용 */}
                  <div className="flex-1">
                    <p className="text-xs text-brand-400 font-semibold uppercase tracking-wider mb-1">
                      {step.subtitle}
                    </p>
                    <h3 className="text-xl font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* 메타 정보 */}
                  <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">소요 기간</p>
                      <p className="text-sm font-semibold text-white">
                        {step.duration}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">산출물</p>
                      <p className="text-sm font-semibold text-white">
                        {step.output}
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* 하단 강조 문구 */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-sm">
            📞 첫 진단 상담은{" "}
            <span className="text-white font-semibold">완전 무료</span>입니다.
            부담 없이 문의하세요.
          </p>
        </div>
      </div>
    </section>
  );
}
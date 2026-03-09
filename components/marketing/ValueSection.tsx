import { Zap, TrendingUp, Lock } from "lucide-react";

const values = [
  {
    icon: Zap,
    color: "from-yellow-500 to-orange-500",
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/20",
    iconColor: "text-yellow-400",
    badge: "⚡ 즉시 성과",
    title: "도입 즉시 반복 업무 자동화",
    description:
      "평균 2주 이내 자동화 파이프라인이 가동됩니다. 긴 도입 기간 없이 빠르게 실무진이 본업에 집중할 수 있는 환경을 만들어 드립니다.",
    metrics: [
      { value: "2주", label: "평균 가동 기간" },
      { value: "80%+", label: "업무 시간 절감" },
    ],
  },
  {
    icon: TrendingUp,
    color: "from-brand-500 to-blue-400",
    bgColor: "bg-brand-500/10",
    borderColor: "border-brand-500/20",
    iconColor: "text-brand-400",
    badge: "💰 명확한 ROI",
    title: "6개월 내 투자비 회수",
    description:
      "도입 비용 대비 절감 효과를 수치로 제시합니다. 실제 업무 볼륨을 기반으로 ROI를 사전에 산출하여 경영진이 납득할 수 있는 근거를 제공합니다.",
    metrics: [
      { value: "6개월", label: "평균 ROI 달성" },
      { value: "3배+", label: "비용 대비 효과" },
    ],
  },
  {
    icon: Lock,
    color: "from-emerald-500 to-teal-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
    iconColor: "text-emerald-400",
    badge: "🔒 안전한 전환",
    title: "기존 시스템 그대로, 리스크 없이",
    description:
      "현재 사용 중인 업무 시스템과 연동하여 구축합니다. 기존 워크플로를 유지하면서 자동화를 단계적으로 적용하므로 업무 중단 리스크가 없습니다.",
    metrics: [
      { value: "100%", label: "기존 시스템 연동" },
      { value: "24/7", label: "운영 모니터링" },
    ],
  },
];

export function ValueSection() {
  return (
    <section
      id="value"
      className="py-24 px-4 sm:px-6 lg:px-8 relative"
      aria-labelledby="value-heading"
    >
      {/* 배경 */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800/50 to-dark-900 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto">
        {/* 섹션 헤더 */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full text-brand-400 text-sm font-medium mb-4">
            왜 테크랩인가
          </span>
          <h2
            id="value-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4"
          >
            3가지{" "}
            <span className="text-gradient">핵심 가치</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            테크랩은 기술 도입이 아닌 실질적인 비즈니스 성과에 집중합니다
          </p>
        </div>

        {/* 카드 그리드 */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          role="list"
          aria-label="핵심 가치 목록"
        >
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <article
                key={value.badge}
                role="listitem"
                className={`glass-card rounded-2xl p-8 border ${value.borderColor} hover:border-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
              >
                {/* 아이콘 */}
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 ${value.bgColor} rounded-xl mb-6`}
                >
                  <Icon
                    className={`w-6 h-6 ${value.iconColor}`}
                    aria-hidden="true"
                  />
                </div>

                {/* 배지 */}
                <p className="text-sm font-semibold text-gray-400 mb-2">
                  {value.badge}
                </p>

                {/* 제목 */}
                <h3 className="text-xl font-bold text-white mb-4">
                  {value.title}
                </h3>

                {/* 설명 */}
                <p className="text-gray-400 leading-relaxed mb-8 text-sm">
                  {value.description}
                </p>

                {/* 수치 */}
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                  {value.metrics.map((metric) => (
                    <div key={metric.label} className="text-center">
                      <p
                        className={`text-2xl font-extrabold bg-gradient-to-r ${value.color} bg-clip-text text-transparent`}
                      >
                        {metric.value}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
import { Zap, Mail, Phone } from "lucide-react";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-800 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 브랜드 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-cta-gradient rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <span className="text-lg font-bold">
                Tech<span className="text-gradient">Lab</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              AI 자동화 기술로 기업의 반복 업무를 제거하고
              <br />
              실질적인 성과를 만들어 드립니다.
            </p>
          </div>

          {/* 서비스 링크 */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              서비스
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>AI 업무 자동화 진단</li>
              <li>자동화 파이프라인 구축</li>
              <li>시스템 통합 연동</li>
              <li>운영 지원 및 유지보수</li>
            </ul>
          </div>

          {/* 연락처 */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              연락처
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-400" aria-hidden="true" />
                <span>contact@techlab.ai</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-400" aria-hidden="true" />
                <span>02-0000-0000</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {currentYear} 테크랩. All rights reserved.</p>
          <div className="flex gap-6">
            <span>사업자등록번호: 000-00-00000</span>
            <span>대표: 홍길동</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
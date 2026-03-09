"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle,
  Loader2,
  ArrowRight,
  Building2,
  User,
  Briefcase,
  Phone,
  Mail,
  FileText,
} from "lucide-react";

interface FormState {
  company: string;
  name: string;
  position: string;
  phone: string;
  email: string;
  task: string;
  companySize: string;
}

const initialForm: FormState = {
  company: "",
  name: "",
  position: "",
  phone: "",
  email: "",
  task: "",
  companySize: "",
};

const companySizes = [
  "10인 미만",
  "10~50인",
  "50~200인",
  "200~1000인",
  "1000인 이상",
];

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.company.trim()) newErrors.company = "회사명을 입력해 주세요";
    if (!form.name.trim()) newErrors.name = "담당자 성함을 입력해 주세요";
    if (!form.phone.trim()) newErrors.phone = "연락처를 입력해 주세요";
    if (!form.email.trim()) {
      newErrors.email = "이메일을 입력해 주세요";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "올바른 이메일 형식으로 입력해 주세요";
    }
    if (!form.task.trim())
      newErrors.task = "자동화하고 싶은 업무를 입력해 주세요";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      // 실제 API 연동 시 아래 fetch를 교체
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSubmitted(true);
    } catch {
      alert("제출 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const fields = [
    {
      name: "company",
      label: "회사명",
      placeholder: "예) 테크랩코리아",
      icon: Building2,
      type: "text",
      required: true,
      colSpan: "col-span-1",
    },
    {
      name: "name",
      label: "담당자 성함",
      placeholder: "예) 홍길동",
      icon: User,
      type: "text",
      required: true,
      colSpan: "col-span-1",
    },
    {
      name: "position",
      label: "직책",
      placeholder: "예) COO / 경영기획팀장",
      icon: Briefcase,
      type: "text",
      required: false,
      colSpan: "col-span-1",
    },
    {
      name: "phone",
      label: "연락처 (전화)",
      placeholder: "예) 010-0000-0000",
      icon: Phone,
      type: "tel",
      required: true,
      colSpan: "col-span-1",
    },
    {
      name: "email",
      label: "이메일",
      placeholder: "예) name@company.com",
      icon: Mail,
      type: "email",
      required: true,
      colSpan: "col-span-full",
    },
  ] as const;

  if (isSubmitted) {
    return (
      <section
        id="contact"
        className="py-24 px-4 sm:px-6 lg:px-8"
        aria-labelledby="contact-success-heading"
      >
        <div className="max-w-lg mx-auto text-center">
          <div
            className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6"
            aria-hidden="true"
          >
            <CheckCircle className="w-10 h-10 text-emerald-400" />
          </div>
          <h2
            id="contact-success-heading"
            className="text-2xl font-bold text-white mb-3"
          >
            신청이 완료되었습니다!
          </h2>
          <p className="text-gray-400 mb-8">
            영업일 기준 1일 이내에 담당자가 직접 연락드립니다.
            <br />
            입력하신 이메일({form.email})로 확인 메일을 보내드렸습니다.
          </p>
          <button
            onClick={() => {
              setIsSubmitted(false);
              setForm(initialForm);
            }}
            className="text-sm text-brand-400 hover:text-brand-300 underline underline-offset-4 transition-colors"
          >
            다시 신청하기
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 lg:px-8 relative"
      aria-labelledby="contact-heading"
    >
      {/* 배경 */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-dark-900 to-dark-800/60 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-2xl mx-auto">
        {/* 헤더 */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full text-brand-400 text-sm font-medium mb-4">
            무료 컨설팅 신청
          </span>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4"
          >
            지금 바로{" "}
            <span className="text-gradient">무료 컨설팅</span>을 신청하세요
          </h2>
          <p className="text-gray-400">
            신청 후 영업일 1일 이내에 담당자가 직접 연락드립니다.
            <br />
            현재 업무 현황만 말씀해 주시면, 자동화 가능 여부를 무료로
            분석해 드립니다.
          </p>
        </div>

        {/* 폼 */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="glass-card rounded-2xl border border-white/10 p-8 space-y-6"
        >
          {/* 텍스트 입력 필드 그리드 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {fields.map((field) => {
              const Icon = field.icon;
              const error = errors[field.name as keyof FormState];
              return (
                <div
                  key={field.name}
                  className={`space-y-1.5 ${field.colSpan}`}
                >
                  <label
                    htmlFor={field.name}
                    className="block text-sm font-medium text-gray-300"
                  >
                    {field.label}
                    {field.required && (
                      <span className="text-red-400 ml-1" aria-label="필수">
                        *
                      </span>
                    )}
                  </label>
                  <div className="relative">
                    <div
                      className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
                      aria-hidden="true"
                    >
                      <Icon className="w-4 h-4 text-gray-500" />
                    </div>
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      value={form[field.name as keyof FormState]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required={field.required}
                      aria-required={field.required}
                      aria-invalid={!!error}
                      aria-describedby={
                        error ? `${field.name}-error` : undefined
                      }
                      className={`w-full pl-10 pr-4 py-3 bg-dark-700/60 border rounded-xl text-white placeholder-gray-600 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/50 ${
                        error
                          ? "border-red-500/50 focus:border-red-500"
                          : "border-white/10 hover:border-white/20 focus:border-brand-500/50"
                      }`}
                    />
                  </div>
                  {error && (
                    <p
                      id={`${field.name}-error`}
                      role="alert"
                      className="text-xs text-red-400"
                    >
                      {error}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* 회사 규모 */}
          <div className="space-y-1.5">
            <label
              htmlFor="companySize"
              className="block text-sm font-medium text-gray-300"
            >
              회사 규모
            </label>
            <select
              id="companySize"
              name="companySize"
              value={form.companySize}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-dark-700/60 border border-white/10 hover:border-white/20 focus:border-brand-500/50 rounded-xl text-white text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/50 appearance-none"
            >
              <option value="" className="bg-dark-700">
                선택해 주세요
              </option>
              {companySizes.map((size) => (
                <option key={size} value={size} className="bg-dark-700">
                  {size}
                </option>
              ))}
            </select>
          </div>

          {/* 자동화 업무 */}
          <div className="space-y-1.5">
            <label
              htmlFor="task"
              className="block text-sm font-medium text-gray-300"
            >
              자동화하고 싶은 업무
              <span className="text-red-400 ml-1" aria-label="필수">
                *
              </span>
            </label>
            <div className="relative">
              <div
                className="absolute top-3 left-3 pointer-events-none"
                aria-hidden="true"
              >
                <FileText className="w-4 h-4 text-gray-500" />
              </div>
              <textarea
                id="task"
                name="task"
                value={form.task}
                onChange={handleChange}
                rows={4}
                required
                aria-required="true"
                aria-invalid={!!errors.task}
                aria-describedby={errors.task ? "task-error" : undefined}
                placeholder="예) 매월 보고서 취합, 견적서 발송, CS 응대, 데이터 정리 등&#10;현재 어떤 반복 업무로 가장 많은 시간을 소비하고 계신지 자유롭게 작성해 주세요."
                className={`w-full pl-10 pr-4 py-3 bg-dark-700/60 border rounded-xl text-white placeholder-gray-600 text-sm resize-none transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/50 ${
                  errors.task
                    ? "border-red-500/50 focus:border-red-500"
                    : "border-white/10 hover:border-white/20 focus:border-brand-500/50"
                }`}
              />
            </div>
            {errors.task && (
              <p id="task-error" role="alert" className="text-xs text-red-400">
                {errors.task}
              </p>
            )}
          </div>

          {/* 개인정보 동의 */}
          <div className="flex items-start gap-3 p-4 bg-white/[0.03] rounded-xl border border-white/5">
            <input
              id="privacy"
              type="checkbox"
              required
              className="mt-0.5 w-4 h-4 rounded border-white/20 bg-dark-700 text-brand-500 focus:ring-brand-500/50 focus:ring-offset-0 cursor-pointer"
              aria-required="true"
            />
            <label
              htmlFor="privacy"
              className="text-xs text-gray-400 leading-relaxed cursor-pointer"
            >
              <span className="text-white font-medium">
                개인정보 수집 및 이용에 동의합니다.
              </span>{" "}
              수집된 정보는 컨설팅 상담 목적으로만 사용되며, 상담 완료 후
              즉시 삭제됩니다.
            </label>
          </div>

          {/* 제출 버튼 */}
          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-cta-gradient hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-white text-base font-bold rounded-xl shadow-lg shadow-brand-500/25 transition-all duration-200 hover:shadow-brand-500/40"
          >
            {isSubmitting ? (
              <>
                <Loader2
                  className="w-5 h-5 animate-spin"
                  aria-hidden="true"
                />
                제출 중...
              </>
            ) : (
              <>
                무료 컨설팅 신청하기
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </>
            )}
          </button>

          <p className="text-center text-xs text-gray-500">
            🔒 개인정보는 안전하게 보호되며, 스팸 메일은 발송되지 않습니다
          </p>
        </form>
      </div>
    </section>
  );
}
"use client"

import { useTheme } from "next-themes"

export function WhyPatterned({ lang }: { lang: "ko" | "en" }) {
  const isKo = lang === "ko"
  const { theme } = useTheme()
  const isDark = theme === "dark"

  const differences = [
    {
      ko: "구조화된 패턴 언어. 누구나 이해한다.",
      en: "Structured pattern language. Everyone understands.",
    },
    {
      ko: "실시간 흐름·관계 매트릭스·미래 플래닝.",
      en: "Real-time flow. Relationship matrix. Future planning.",
    },
    {
      ko: "매일 쓴다. 쉽다. 깊다.",
      en: "Daily use. Simple. Deep.",
    },
    {
      ko: "625억 조합 구조. 한 번에 정리된다.",
      en: "62.5B combinations. All in one structure.",
    },
    {
      ko: "분석·관계·예측·조언. 하나의 패턴으로.",
      en: "Analysis. Relationships. Prediction. Guidance. One pattern.",
    },
  ]

  const metrics = [
    { ko: "2,500+ 베타 테스터", en: "2,500+ beta testers" },
    { ko: "타고난 패턴만 저장. 익명.", en: "Birth data only. Anonymized." },
    { ko: "과학적 패턴 알고리즘", en: "Scientific pattern algorithm" },
  ]

  return (
    <section id="why" lang={lang} className={`border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 py-16 relative z-10`}>
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <span className={`text-[10px] uppercase tracking-[0.26em] text-neutral-500 dark:text-neutral-400`}>
            {isKo ? "차별점" : "What makes us different"}
          </span>
          <h2 
            className={`mt-3 text-2xl font-semibold md:text-3xl text-neutral-900 dark:text-neutral-50`}
            style={{ 
              fontFamily: isKo 
                ? 'var(--font-noto-sans-kr), "Noto Sans KR", sans-serif' 
                : '"Sentient", sans-serif',
              fontWeight: isKo ? 600 : 200
            }}
          >
            {isKo ? "왜 PATTERNED인가?" : "Why PATTERNED?"}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-1">
          <div className={`rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 p-8`}>
            <ul className="space-y-4">
              {differences.map((item, idx) => (
                <li
                  key={idx}
                  className={`flex items-start gap-3 text-sm text-neutral-700 dark:text-neutral-300`}
                  style={isKo ? { fontFamily: 'var(--font-noto-sans-kr), "Noto Sans KR", sans-serif' } : undefined}
                >
                  <span className="mt-1 h-1 w-1 rounded-full bg-amber-500" />
                  <span>{isKo ? item.ko : item.en}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-6 text-center">
          {metrics.map((metric, idx) => (
            <div
              key={idx}
              className={`text-xs text-neutral-600 dark:text-neutral-400`}
              style={isKo ? { fontFamily: 'var(--font-noto-sans-kr), "Noto Sans KR", sans-serif' } : undefined}
            >
              {isKo ? metric.ko : metric.en}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


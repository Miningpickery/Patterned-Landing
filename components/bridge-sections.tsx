"use client"

import { BridgeVisualization } from "./bridge-visualizations"

// Bridge 데이터를 컴포넌트 외부로 이동하여 매 렌더링마다 재생성 방지
const BRIDGES_DATA = [
    {
      kicker: "Bridge 1",
      area: { ko: "자기 이해", en: "Self-understanding" },
      ko: {
        title: "왜 항상 같은 실수를 반복할까?",
        bullets: [
          "왜 항상 같은 실수를 반복할까?",
          "내 선택의 기준이 뭘까?",
          "내 강점과 약점이 정확히 뭔지 모르겠다",
          "나를 한 문장으로 정의할 수 없다",
        ],
      },
      en: {
        title: "Why do I keep repeating the same mistakes?",
        bullets: [
          "Why do I keep repeating the same mistakes?",
          "What drives my choices?",
          "I don't know my exact strengths and weaknesses",
          "I can't define myself in one sentence",
        ],
      },
    },
    {
      kicker: "Bridge 2",
      area: { ko: "타인 분석", en: "Understanding others" },
      ko: {
        title: "왜 이 사람과는 편하고 저 사람과는 불편할까?",
        bullets: [
          "왜 이 사람과는 편하고 저 사람과는 불편할까?",
          "상대방의 진짜 의도를 모르겠다",
          "관계에서 에너지가 왜 이렇게 빠져나갈까?",
          "누구와 함께해야 할지 선택이 어렵다",
        ],
      },
      en: {
        title: "Why am I comfortable with some but not others?",
        bullets: [
          "Why am I comfortable with some but not others?",
          "I don't understand their true intentions",
          "Why does this relationship drain my energy?",
          "It's hard to choose who to be with",
        ],
      },
    },
    {
      kicker: "Bridge 3",
      area: { ko: "시간 흐름", en: "Time flow" },
      ko: {
        title: "지금이 무언가 시작하기 좋은 시점인지 모르겠다",
        bullets: [
          "지금이 무언가 시작하기 좋은 시점인지 모르겠다",
          "왜 이번 달은 모든 게 막히는 느낌일까?",
          "언제 노력하고 언제 쉬어야 할지 모르겠다",
          "시간의 흐름이 나에게 유리한지 불리한지 모르겠다",
        ],
      },
      en: {
        title: "I don't know if now is the right time to start",
        bullets: [
          "I don't know if now is the right time to start",
          "Why does everything feel blocked this month?",
          "I don't know when to push and when to rest",
          "I don't know if time is on my side",
        ],
      },
    },
    {
      kicker: "Bridge 4",
      area: { ko: "주변 관계", en: "Surrounding relationships" },
      ko: {
        title: "나와 시간, 나와 타인, 나와 환경... 모든 게 복잡하게 얽혀있다",
        bullets: [
          "나와 시간, 나와 타인, 나와 환경... 모든 게 복잡하게 얽혀있다",
          "주변의 모든 관계가 어떻게 작동하는지 모르겠다",
          "왜 어떤 날은 모든 게 잘 풀리고 어떤 날은 안 될까?",
          "나를 둘러싼 시스템 전체를 이해하고 싶다",
        ],
      },
      en: {
        title: "Me and time, me and others, me and environment... everything is tangled",
        bullets: [
          "Me and time, me and others, me and environment... everything is tangled",
          "I don't know how all surrounding relationships work",
          "Why do some days everything works and others don't?",
          "I want to understand the whole system around me",
        ],
      },
    },
    {
      kicker: "Bridge 5",
      area: { ko: "미래 예측", en: "Future prediction" },
      ko: {
        title: "이 결정이 미래에 어떤 결과를 가져올지 모르겠다",
        bullets: [
          "이 결정이 미래에 어떤 결과를 가져올지 모르겠다",
          "지금이 투자/변화하기 좋은 타이밍인지 모르겠다",
          "기회를 놓치고 있는 건 아닐까?",
          "성공 확률이 높은 시점을 알고 싶다",
        ],
      },
      en: {
        title: "I don't know what this decision will bring",
        bullets: [
          "I don't know what this decision will bring",
          "I don't know if now is good timing for investment/change",
          "Am I missing opportunities?",
          "I want to know when success probability is high",
        ],
      },
    },
    {
      kicker: "Bridge 6",
      area: { ko: "신뢰성", en: "Trust" },
      ko: {
        title: "이게 정말 과학적인 건가, 아니면 그냥 미신인가?",
        bullets: [
          "이게 정말 과학적인 건가, 아니면 그냥 미신인가?",
          "왜 믿어야 하는지 근거가 모호하다",
          "알고리즘이 어떻게 작동하는지 설명할 수 없다",
          "수천 년 전 철학이 지금도 유효한지 의문이다",
        ],
      },
      en: {
        title: "Is this really scientific or just superstition?",
        bullets: [
          "Is this really scientific or just superstition?",
          "The reason to believe is vague",
          "I can't explain how the algorithm works",
          "I doubt if philosophy from millennia ago is still valid",
        ],
      },
    },
    {
      kicker: "Bridge 7",
      area: { ko: "왜 PATTERNED인가?", en: "Why PATTERNED?" },
      ko: {
        title: "인간분석·미래예측·결정조언. 동양의 지혜. 한곳에.",
        bullets: [
          "인간분석, 미래예측, 결정조언... 각각 따로 찾아야 해서 복잡하다",
          "동양의 지혜가 현대에 어떻게 적용되는지 모르겠다",
          "모든 걸 한 곳에서 쉽게 보고 싶다",
          "복잡한 해석 없이 명확하게 알고 싶다",
        ],
      },
      en: {
        title: "Human analysis. Future prediction. Decision guidance. Eastern wisdom. All in one.",
        bullets: [
          "Human analysis, future prediction, guidance... too complex to find separately",
          "I don't know how Eastern wisdom applies to modern life",
          "I want to see everything easily in one place",
          "I want to know clearly without complex interpretation",
        ],
      },
    },
  ] as const

// 색상 배열을 컴포넌트 외부로 이동하여 매 렌더링마다 재생성 방지
const BG_COLORS = [
  "bg-white dark:bg-black",                    // Bridge 1: 화이트 / 블랙
  "bg-neutral-50 dark:bg-neutral-950",         // Bridge 2: 밝은 그레이 / 매우 어두운 그레이
  "bg-neutral-100 dark:bg-neutral-900",        // Bridge 3: 밝은 그레이 / 어두운 그레이
  "bg-neutral-200 dark:bg-neutral-800",        // Bridge 4: 중간 밝은 그레이 / 중간 어두운 그레이
  "bg-neutral-300 dark:bg-neutral-700",        // Bridge 5: 약간 어두운 그레이 / 약간 밝은 그레이
  "bg-neutral-200 dark:bg-neutral-800",        // Bridge 6: 중간 밝은 그레이 / 중간 어두운 그레이
  "bg-white dark:bg-black",                    // Bridge 7: 화이트 / 블랙
] as const

const TEXT_COLORS = [
  "text-neutral-900 dark:text-neutral-50",  // Bridge 1: 다크 텍스트 / 라이트 텍스트
  "text-neutral-900 dark:text-neutral-50",  // Bridge 2: 다크 텍스트 / 라이트 텍스트
  "text-neutral-900 dark:text-neutral-50",  // Bridge 3: 다크 텍스트 / 라이트 텍스트
  "text-neutral-900 dark:text-neutral-50",  // Bridge 4: 다크 텍스트 / 라이트 텍스트
  "text-neutral-900 dark:text-neutral-50",  // Bridge 5: 다크 텍스트 / 라이트 텍스트
  "text-neutral-900 dark:text-neutral-50",  // Bridge 6: 다크 텍스트 / 라이트 텍스트
  "text-neutral-900 dark:text-neutral-50",  // Bridge 7: 다크 텍스트 / 라이트 텍스트
] as const

const SUB_TEXT_COLORS = [
  "text-neutral-600 dark:text-neutral-400",  // Bridge 1
  "text-neutral-600 dark:text-neutral-400",  // Bridge 2
  "text-neutral-700 dark:text-neutral-300",  // Bridge 3
  "text-neutral-700 dark:text-neutral-300",  // Bridge 4
  "text-neutral-600 dark:text-neutral-400",  // Bridge 5
  "text-neutral-700 dark:text-neutral-300",  // Bridge 6
  "text-neutral-600 dark:text-neutral-400",  // Bridge 7
] as const

export default function BridgeSections({ lang }: { lang: "ko" | "en" }) {
  const current = lang === "ko" ? "ko" : "en"

  return (
    <>
      {BRIDGES_DATA.map((bridge, idx) => {
        
              return (
                <section
                  key={idx}
                  id={idx === 0 ? "bridge1" : idx === 6 ? "why" : undefined}
                  lang={lang}
                  className={`h-screen w-full flex items-center justify-center relative z-10 ${
                    BG_COLORS[idx]
                  } ${TEXT_COLORS[idx]} py-20`}
                  style={{
                    willChange: 'transform',
                    contain: 'layout style paint'
                  }}
                >
          <div className="max-w-7xl mx-auto px-6 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left: Problem statements */}
              <div className="border-l-2 border-amber-500 pl-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-amber-500 font-medium">
                    {bridge.kicker}
                  </span>
                  {bridge.area && (
                    <span className={`text-xs uppercase tracking-wider ${SUB_TEXT_COLORS[idx]}`}>
                      {bridge.area[current]}
                    </span>
                  )}
                </div>
                <h3 
                  className={`text-3xl font-semibold mb-8 md:text-4xl lg:text-5xl leading-tight ${
                    TEXT_COLORS[idx]
                  }`}
                  style={{ 
                    fontFamily: current === 'ko' 
                      ? 'var(--font-noto-sans-kr), "Noto Sans KR", sans-serif' 
                      : '"Sentient", sans-serif',
                    fontWeight: current === 'ko' ? 600 : 200
                  }}
                >
                  {bridge[current].title}
                </h3>
                <ul className="space-y-4">
                  {bridge[current].bullets.map((bullet, i) => (
                    <li 
                      key={i} 
                      className={`flex items-start gap-3 text-base md:text-lg leading-relaxed ${SUB_TEXT_COLORS[idx]}`}
                      style={current === 'ko' ? { fontFamily: 'var(--font-noto-sans-kr), "Noto Sans KR", sans-serif' } : undefined}
                    >
                      <span className="mt-2.5 h-1.5 w-8 rounded-full bg-amber-500 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Right: Visualization (Answer) */}
              <div className="flex items-center justify-center h-full min-h-[400px] w-full lg:w-auto">
                <BridgeVisualization bridgeIndex={idx} lang={lang} />
              </div>
            </div>
          </div>
        </section>
      )})}
    </>
  )
}

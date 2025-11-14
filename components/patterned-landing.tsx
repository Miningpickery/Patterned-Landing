"use client"

import { useState, useMemo, type FormEvent } from "react"
import { motion, AnimatePresence } from "framer-motion"

const BRIDGES = {
  ko: [
    {
      kicker: "Bridge 1",
      title: "너는 패턴드되어 있다",
      body: "너의 선택은 늘 같은 방향을 가리킵니다. 충동처럼 보이던 감정, 즉흥처럼 보이던 행동마저 하나의 구조로 이어진 패턴입니다.",
      bullets: ["내적 동기 → 판단 → 행동의 일관성", "강점과 리스크의 기원", "구조적 아키타입"],
    },
    {
      kicker: "Bridge 2",
      title: "관계는 두 패턴이 충돌하거나 맞물릴 때 결정된다",
      body: "호감, 거리감, 갈등은 두 패턴의 기울기가 만날 때 일어나는 구조적 현상입니다.",
      bullets: ["나 × 상대의 패턴 맵", "조화·긴장·자극", "갈등 메커니즘"],
    },
    {
      kicker: "Bridge 3",
      title: "시간에도 패턴이 흐른다",
      body: "지금이 확장기인지, 조정기인지—시간의 계절은 당신의 흐름을 바꿉니다.",
      bullets: ["일·월·년 흐름", "확장/조정/안정 진단", "지금 할 일 vs 피할 일"],
    },
    {
      kicker: "Bridge 4",
      title: "625억 관계 조합의 작동 원리",
      body: "두 사람이 만나면 하나의 시스템을 형성합니다. PATTERNED는 그 작동 원리를 시각화합니다.",
      bullets: ["역할 상보성", "에너지 상승 vs 소모", "갈등→회복 순환"],
    },
    {
      kicker: "Bridge 5",
      title: "미래의 흐름은 패턴으로 예측된다",
      body: "타이밍이 절반입니다. 날짜마다 달라지는 기울기는 가능성의 방향을 알려줍니다.",
      bullets: ["날짜별 기회·리스크", "밀 날 / 피할 날", "리듬 플랜"],
    },
    {
      kicker: "Bridge 6",
      title: "동양철학은 패턴의 언어였다",
      body: "수천 년 동안 인간과 세계의 흐름을 기록해온 동양철학을 데이터를 통해 재구현합니다.",
      bullets: ["구조적 재해석", "설명 가능한 알고리즘", "감성과 논리"],
    },
    {
      kicker: "Bridge 7",
      title: "나 · 관계 · 미래는 하나의 패턴",
      body: "나를 이해하고, 관계를 해석하고, 미래를 대비하는 일은 모두 같은 구조입니다.",
      bullets: ["개인 패턴", "관계 매트릭스", "미래 흐름"],
    },
  ],
  en: [
    {
      kicker: "Bridge 1",
      title: "You are patterned.",
      body: "Your choices point to the same direction. What looked like impulse was structure.",
      bullets: ["Drive → judgment → behavior", "Root mechanics", "Structural archetype"],
    },
    {
      kicker: "Bridge 2",
      title: "Relationships operate on pattern collisions",
      body: "Affinity, distance, conflict—the result of two patterns meeting.",
      bullets: ["You × Others geometry", "Harmony / tension", "Conflict mechanism"],
    },
    {
      kicker: "Bridge 3",
      title: "Time has its own pattern flow",
      body: "Expansion, consolidation, adjustment—once you see the flow, decisions clear.",
      bullets: ["Daily · monthly · yearly", "Rising / adjusting phases", "Act vs postpone"],
    },
    {
      kicker: "Bridge 4",
      title: "62.5B relationship combinations decoded",
      body: "Every pair forms a unique code. PATTERNED visualizes it.",
      bullets: ["Complementarity", "Energizing vs draining", "Recovery loops"],
    },
    {
      kicker: "Bridge 5",
      title: "Future flow is predictable",
      body: "Timing shifts odds. Each day's tilt reveals how possibilities move.",
      bullets: ["Opportunity map", "Advance / avoid days", "Timing plans"],
    },
    {
      kicker: "Bridge 6",
      title: "Eastern philosophy is a pattern language",
      body: "Ancient systems mapped human flow. PATTERNED rebuilds that intelligence.",
      bullets: ["Structural reinterpretation", "Explainable algorithm", "Clarity with depth"],
    },
    {
      kicker: "Bridge 7",
      title: "Self · Relations · Future — one system",
      body: "Understanding yourself, decoding relationships, preparing—they use the same structure.",
      bullets: ["Personal report", "Relationship matrix", "Future plan"],
    },
  ],
}

type PatternLabel = { ko: string; en: string }

type PatternResult = {
  pattern: PatternLabel
  drive: PatternLabel
  mind: PatternLabel
  action: PatternLabel
  tilt: number
  phase: string
}

const PatternedLanding = () => {
  const [lang, setLang] = useState<"ko" | "en">("ko")
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [emailError, setEmailError] = useState("")
  const [patternError, setPatternError] = useState("")
  const [birthYear, setBirthYear] = useState("")
  const [birthMonth, setBirthMonth] = useState("")
  const [birthDay, setBirthDay] = useState("")
  const [birthHour, setBirthHour] = useState("")
  const [showPattern, setShowPattern] = useState(false)
  const [patternResult, setPatternResult] = useState<PatternResult | null>(null)

  const isKo = lang === "ko"
  const bridgeData = isKo ? BRIDGES.ko : BRIDGES.en

  const timingMap = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => {
        const intensity = Math.random()
        return {
          key: i,
          intensity,
          color: intensity > 0.7 ? "#22c55e" : intensity > 0.4 ? "#737373" : "#ef4444",
          opacity: 0.3 + intensity * 0.5,
        }
      }),
    [],
  )

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setEmailError("")

    if (!/.+@.+\..+/.test(email.trim())) {
      setEmailError(isKo ? "이메일 형식을 확인해주세요." : "Please check your email format.")
      return
    }
    setSubmitted(true)
  }

  const handlePatternSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setPatternError("")

    const year = Number.parseInt(birthYear, 10)
    const month = Number.parseInt(birthMonth, 10)
    const day = Number.parseInt(birthDay, 10)
    const hour = Number.parseInt(birthHour, 10)

    const currentYear = new Date().getFullYear()

    if (!year || year < 1900 || year > currentYear) {
      setPatternError(isKo ? `올바른 연도 (1900-${currentYear})` : `Valid year (1900-${currentYear})`)
      return
    }
    if (!month || month < 1 || month > 12) {
      setPatternError(isKo ? "올바른 월 (1-12)" : "Valid month (1-12)")
      return
    }
    if (!day || day < 1 || day > 31) {
      setPatternError(isKo ? "올바른 일 (1-31)" : "Valid day (1-31)")
      return
    }
    if (!hour || hour < 0 || hour > 23) {
      setPatternError(isKo ? "올바른 시간 (0-23)" : "Valid hour (0-23)")
      return
    }

    const patterns: PatternLabel[] = [
      { ko: "열정적 개척자형", en: "Energetic Trailblazer" },
      { ko: "균형잡힌 중재자형", en: "Balanced Mediator" },
      { ko: "창의적 혁신가형", en: "Creative Innovator" },
      { ko: "신중한 전략가형", en: "Prudent Strategist" },
      { ko: "카리스마 리더형", en: "Charismatic Leader" },
      { ko: "감성적 예술가형", en: "Empathetic Artist" },
    ]

    const drives: PatternLabel[] = [
      { ko: "성장", en: "Growth" },
      { ko: "안정", en: "Stability" },
      { ko: "조화", en: "Harmony" },
      { ko: "혁신", en: "Innovation" },
      { ko: "영향력", en: "Influence" },
    ]

    const minds: PatternLabel[] = [
      { ko: "직관형", en: "Intuitive" },
      { ko: "논리형", en: "Logical" },
      { ko: "감성형", en: "Emotional" },
      { ko: "분석형", en: "Analytical" },
    ]

    const actions: PatternLabel[] = [
      { ko: "리더십 표현", en: "Expressive Leadership" },
      { ko: "협력 중심", en: "Collaborative" },
      { ko: "독립 실행", en: "Independent Action" },
      { ko: "전략 수립", en: "Strategic Planning" },
    ]

    const seed = year + month * 100 + day * 10000 + hour
    const tiltValue = 45 + ((seed * 23) % 40) // 45~84
    const tiltPhase =
      tiltValue > 70
        ? isKo
          ? "확장기"
          : "Expansion"
        : tiltValue > 50
          ? isKo
            ? "안정기"
            : "Stability"
          : isKo
            ? "조정기"
            : "Adjustment"

    const result: PatternResult = {
      pattern: patterns[seed % patterns.length],
      drive: drives[(seed * 7) % drives.length],
      mind: minds[(seed * 13) % minds.length],
      action: actions[(seed * 19) % actions.length],
      tilt: tiltValue,
      phase: tiltPhase,
    }

    setPatternResult(result)
    setShowPattern(true)
  }

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50">
      <header className="sticky top-0 z-30 border-b border-neutral-800/70 bg-neutral-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-xs font-semibold text-neutral-900">
              P
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xs uppercase tracking-[0.24em] text-neutral-400">PATTERNED</span>
              <span className="text-[11px] text-neutral-500">Pattern intelligence for humans</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <nav className="hidden items-center gap-4 md:flex">
              {["hero", "bridge1", "why", "cta"].map((id, i) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="rounded-full px-3 py-1 text-[11px] text-neutral-400 hover:bg-neutral-800 hover:text-neutral-50"
                >
                  {isKo ? ["메인", "패턴", "차별점", "시작"][i] : ["Home", "Patterns", "Why", "Start"][i]}
                </button>
              ))}
            </nav>
            <div className="flex gap-1 rounded-full border border-neutral-700 bg-neutral-900/60 p-1">
              <button
                className={`rounded-full px-3 py-1 ${isKo ? "bg-neutral-50 text-neutral-950" : "text-neutral-400"}`}
                onClick={() => setLang("ko")}
              >
                KR
              </button>
              <button
                className={`rounded-full px-3 py-1 ${!isKo ? "bg-neutral-50 text-neutral-950" : "text-neutral-400"}`}
                onClick={() => setLang("en")}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      <section id="hero" className="border-b border-neutral-900 bg-gradient-to-b from-neutral-950 to-neutral-900/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:flex-row md:py-20">
          <div className="flex flex-1 flex-col gap-6">
            <div className="inline-flex max-w-max items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/70 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-neutral-400">
              <span className="h-1 w-1 rounded-full bg-emerald-400" />
              <span>{isKo ? "너는 패턴드되어 있다" : "You are patterned."}</span>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">You are patterned.</h1>
            <p className="max-w-xl text-sm leading-relaxed text-neutral-300 md:text-[15px]">
              {isKo
                ? "너의 인생은 우연이 아닙니다. 태어난 순간부터 하나의 패턴으로 움직여 왔습니다. 이제 그 구조를 처음으로, 선명하게 보게 될 것입니다."
                : "Your life has never been random. From the day you were born, a single pattern has been unfolding. For the first time, you will see its structure clearly."}
            </p>

            <form onSubmit={handlePatternSubmit} className="flex max-w-2xl flex-col gap-3">
              <div className="flex flex-wrap gap-2">
                <input
                  type="number"
                  value={birthYear}
                  onChange={(e) => setBirthYear(e.target.value)}
                  placeholder={isKo ? "연도 (1990)" : "Year (1990)"}
                  className="min-w-[120px] flex-1 rounded-full border border-neutral-700 bg-neutral-900/80 px-4 py-2.5 text-xs text-neutral-50 placeholder:text-neutral-500 focus:border-neutral-50 focus:outline-none"
                />
                <input
                  type="number"
                  value={birthMonth}
                  onChange={(e) => setBirthMonth(e.target.value)}
                  placeholder={isKo ? "월" : "Month"}
                  className="w-20 rounded-full border border-neutral-700 bg-neutral-900/80 px-4 py-2.5 text-xs text-neutral-50 placeholder:text-neutral-500 focus:border-neutral-50 focus:outline-none"
                />
                <input
                  type="number"
                  value={birthDay}
                  onChange={(e) => setBirthDay(e.target.value)}
                  placeholder={isKo ? "일" : "Day"}
                  className="w-20 rounded-full border border-neutral-700 bg-neutral-900/80 px-4 py-2.5 text-xs text-neutral-50 placeholder:text-neutral-500 focus:border-neutral-50 focus:outline-none"
                />
                <input
                  type="number"
                  value={birthHour}
                  onChange={(e) => setBirthHour(e.target.value)}
                  placeholder={isKo ? "시" : "Hour"}
                  className="w-20 rounded-full border border-neutral-700 bg-neutral-900/80 px-4 py-2.5 text-xs text-neutral-50 placeholder:text-neutral-500 focus:border-neutral-50 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-neutral-50 px-5 py-2.5 text-xs font-semibold text-neutral-950 hover:bg-neutral-200"
                >
                  {isKo ? "패턴 확인" : "See Pattern"}
                </button>
              </div>
              <AnimatePresence>
                {patternError && (
                  <motion.p
                    key="pattern-error"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-[11px] text-red-400"
                  >
                    {patternError}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>

            <p className="text-[11px] text-neutral-500">
              {isKo ? "생년월일시만 입력하면 즉시 확인. 저장 안됨." : "Instant analysis. Nothing saved."}
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-2 flex max-w-md flex-col gap-3 border-t border-neutral-800 pt-6 sm:flex-row"
            >
              <div className="flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    setSubmitted(false)
                    setEmailError("")
                  }}
                  placeholder={isKo ? "출시 알림 받기" : "Get early access"}
                  className="w-full rounded-full border border-neutral-700 bg-neutral-900/80 px-4 py-2.5 text-xs text-neutral-50 placeholder:text-neutral-500 focus:border-neutral-50 focus:outline-none"
                />
                <AnimatePresence mode="wait">
                  {emailError && (
                    <motion.p
                      key="email-error"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-1 text-[11px] text-red-400"
                    >
                      {emailError}
                    </motion.p>
                  )}
                  {!emailError && submitted && (
                    <motion.p
                      key="email-success"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-1 text-[11px] text-emerald-400"
                    >
                      {isKo ? "알림 신청 완료!" : "You're on the list!"}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
              <button
                type="submit"
                className="rounded-full bg-neutral-800 px-5 py-2.5 text-xs font-semibold text-neutral-50 hover:bg-neutral-700"
              >
                {isKo ? "알림 받기" : "Notify Me"}
              </button>
            </form>
          </div>

          <div className="flex flex-1 items-center justify-center">
            <AnimatePresence mode="wait">
              {!showPattern ? (
                <motion.div
                  key="orb"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative h-72 w-72 rounded-[2rem] border border-neutral-800 bg-gradient-to-b from-neutral-900 to-black p-[1px] shadow-[0_0_60px_rgba(0,0,0,0.9)] lg:h-80 lg:w-80"
                >
                  <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[1.9rem] bg-neutral-950">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 22, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                      className="absolute inset-[-20%] rounded-full bg-[radial-gradient(circle_at_30%_20%,rgba(244,244,245,0.24),transparent_60%),radial-gradient(circle_at_70%_80%,rgba(34,197,94,0.3),transparent_55%)] opacity-80"
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_100%,rgba(0,0,0,0.9),rgba(0,0,0,1))]" />
                    <div className="relative flex h-full flex-col justify-between p-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                          {isKo ? "샘플 프로필" : "Sample profile"}
                        </span>
                        <span className="text-xs font-medium text-neutral-50">
                          {isKo ? "열정적 개척자형" : "Energetic trailblazer"}
                        </span>
                        <span className="text-[11px] text-neutral-400">
                          {isKo
                            ? "동기: 성장 · 사고: 직관 · 행동: 리더십"
                            : "Drive: growth · Mind: intuitive · Action: leadership"}
                        </span>
                      </div>
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                            {isKo ? "오늘의 기울기" : "Today's tilt"}
                          </span>
                          <span className="rounded-full bg-neutral-900/80 px-2 py-1 text-[10px] text-neutral-200">
                            {isKo ? "확장기" : "Expansion"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex h-[3px] flex-1 rounded-full bg-neutral-800">
                            <div className="h-[3px] w-2/3 rounded-full bg-gradient-to-r from-neutral-100 via-emerald-400 to-emerald-500" />
                          </div>
                          <span className="text-[10px] text-neutral-400">+67%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative w-full max-w-md rounded-[2rem] border border-neutral-800 bg-gradient-to-b from-neutral-900 to-black p-[1px] shadow-[0_0_60px_rgba(0,0,0,0.9)]"
                >
                  <div className="rounded-[1.9rem] bg-neutral-950 p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                        {isKo ? "나의 패턴" : "Your pattern"}
                      </span>
                      <button
                        onClick={() => setShowPattern(false)}
                        className="text-[11px] text-neutral-500 hover:text-neutral-300"
                      >
                        ✕
                      </button>
                    </div>
                    <h3 className="mb-1 text-xl font-semibold">
                      {isKo ? patternResult?.pattern.ko : patternResult?.pattern.en}
                    </h3>
                    <p className="mb-4 text-[11px] text-neutral-400">
                      {isKo
                        ? `동기: ${patternResult?.drive.ko ?? ""} · 사고: ${patternResult?.mind.ko ?? ""} · 행동: ${patternResult?.action.ko ?? ""}`
                        : `Drive: ${patternResult?.drive.en ?? ""} · Mind: ${patternResult?.mind.en ?? ""} · Action: ${patternResult?.action.en ?? ""}`}
                    </p>
                    <div className="mb-4 flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                          {isKo ? "현재 기울기" : "Current tilt"}
                        </span>
                        <span className="rounded-full bg-neutral-900/80 px-2 py-1 text-[10px]">
                          {patternResult?.phase}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex h-[3px] flex-1 rounded-full bg-neutral-800">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${patternResult?.tilt ?? 0}%` }}
                            transition={{ duration: 1 }}
                            className="h-[3px] rounded-full bg-gradient-to-r from-neutral-100 via-emerald-400 to-emerald-500"
                          />
                        </div>
                        <span className="text-[10px] text-neutral-400">+{patternResult?.tilt ?? 0}%</span>
                      </div>
                    </div>
                    <div className="border-t border-neutral-800 pt-4">
                      {patternResult && (
                        <div className="mb-4 grid gap-3 text-[11px] text-neutral-300 sm:grid-cols-2">
                          <div>
                            <p className="mb-1 font-semibold text-neutral-100">{isKo ? "분석" : "Analysis"}</p>
                            <p className="text-neutral-400">
                              {isKo
                                ? `${patternResult?.drive.ko ?? ""} 욕구가 감정과 판단, 행동으로 이어지는 내면 구조를 보여줍니다.`
                                : `Shows how your ${(patternResult?.drive.en ?? "").toLowerCase()} drive flows into emotion, judgment and behavior.`}
                            </p>
                          </div>
                          <div>
                            <p className="mb-1 font-semibold text-neutral-100">{isKo ? "관계" : "Relationships"}</p>
                            <p className="text-neutral-400">
                              {isKo
                                ? "누구와 있을 때 에너지가 올라가고 소모되는지, 관계 패턴의 기본 축을 잡아줍니다."
                                : "Hints at who energizes you and who drains you — the core axes of your relationship pattern."}
                            </p>
                          </div>
                          <div>
                            <p className="mb-1 font-semibold text-neutral-100">{isKo ? "예측" : "Prediction"}</p>
                            <p className="text-neutral-400">
                              {isKo
                                ? `${patternResult?.phase ?? ""} 흐름이 지금 부, 커리어, 시도의 성공 확률에 어떤 기울기를 주는지 요약합니다.`
                                : `Uses your current "${patternResult?.phase ?? ""}" phase to summarize odds around money, work and new bets.`}
                            </p>
                          </div>
                          <div>
                            <p className="mb-1 font-semibold text-neutral-100">{isKo ? "조언" : "Guidance"}</p>
                            <p className="text-neutral-400">
                              {isKo
                                ? "오늘은 어디에 힘을 쓰고, 무엇을 미루어야 할지 방향을 잡는 나침반 역할을 합니다."
                                : "Acts as a compass for where to lean in today and what can wait for later."}
                            </p>
                          </div>
                        </div>
                      )}
                      <p className="mb-4 text-[11px] text-neutral-300">
                        {isKo
                          ? "간단 체험 버전입니다. 전체 리포트에서는 내면 분석·관계·예측·조언이 625억 조합 구조 안에서 한 번에 정리됩니다."
                          : "This is a lightweight preview. The full report weaves analysis, relationships, prediction and guidance into the 62.5B-combination structure."}
                      </p>
                      <button
                        onClick={() => scrollTo("cta")}
                        className="w-full rounded-full bg-neutral-50 px-4 py-2.5 text-xs font-semibold text-neutral-950 hover:bg-neutral-200"
                      >
                        {isKo ? "전체 리포트 보기" : "See Full Report"}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <main className="bg-neutral-950">
        {bridgeData.map((bridge, idx) => (
          <section
            key={idx}
            id={`bridge${idx + 1}`}
            className={`border-b border-neutral-900 ${idx % 2 === 0 ? "" : "bg-neutral-950/95"}`}
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 md:flex-row md:py-16">
              <div className="flex flex-1 flex-col gap-3">
                <span className="text-[10px] uppercase tracking-[0.26em] text-neutral-500">{bridge.kicker}</span>
                <h2 className="text-xl font-semibold md:text-2xl">{bridge.title}</h2>
                <p className="max-w-xl text-sm leading-relaxed text-neutral-300 md:text-[15px]">{bridge.body}</p>
                <ul className="mt-3 space-y-1.5 text-[13px] text-neutral-300">
                  {bridge.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-[6px] h-[3px] w-[18px] rounded-full bg-neutral-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-1 items-center justify-center">
                <div className="w-full max-w-sm rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6">
                  {idx === 0 && (
                    <div className="flex flex-col gap-4">
                      <p className="text-[11px] text-neutral-300">
                        {isKo ? "동기·판단·행동이 연결된 패턴 라인" : "Pattern line connecting drive, mind, action"}
                      </p>
                      <svg viewBox="0 0 200 120" className="w-full">
                        <defs>
                          <linearGradient id="lg" x1="0%" x2="100%">
                            <stop offset="0%" stopColor="#f4f4f5" stopOpacity="0.3" />
                            <stop offset="50%" stopColor="#22c55e" stopOpacity="0.7" />
                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.9" />
                          </linearGradient>
                        </defs>
                        <motion.path
                          d="M 10,60 Q 60,20 100,60 T 190,60"
                          stroke="url(#lg)"
                          strokeWidth="2"
                          fill="none"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 2 }}
                        />
                        <circle cx="10" cy="60" r="3" fill="#f4f4f5" />
                        <circle cx="100" cy="60" r="3" fill="#22c55e" />
                        <circle cx="190" cy="60" r="3" fill="#3b82f6" />
                        <text x="10" y="85" fontSize="8" fill="#a3a3a3" textAnchor="middle">
                          {isKo ? "동기" : "Drive"}
                        </text>
                        <text x="100" y="85" fontSize="8" fill="#a3a3a3" textAnchor="middle">
                          {isKo ? "사고" : "Mind"}
                        </text>
                        <text x="190" y="85" fontSize="8" fill="#a3a3a3" textAnchor="middle">
                          {isKo ? "행동" : "Action"}
                        </text>
                      </svg>
                    </div>
                  )}
                  {idx === 1 && (
                    <div className="flex flex-col gap-4">
                      <p className="text-[11px] text-neutral-300">
                        {isKo ? "조화/긴장 축 관계 매트릭스" : "Harmony/tension relationship matrix"}
                      </p>
                      <svg viewBox="0 0 200 200" className="w-full">
                        <line x1="100" y1="10" x2="100" y2="190" stroke="#404040" />
                        <line x1="10" y1="100" x2="190" y2="100" stroke="#404040" />
                        <motion.circle
                          cx="140"
                          cy="60"
                          r="6"
                          fill="#22c55e"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.3 }}
                        />
                        <motion.circle
                          cx="60"
                          cy="140"
                          r="6"
                          fill="#ef4444"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.6 }}
                        />
                        <text x="195" y="105" fontSize="9" fill="#737373">
                          {isKo ? "조화" : "Harmony"}
                        </text>
                        <text x="105" y="15" fontSize="9" fill="#737373">
                          {isKo ? "긴장" : "Tension"}
                        </text>
                      </svg>
                    </div>
                  )}
                  {idx === 2 && (
                    <div className="flex flex-col gap-4">
                      <p className="text-[11px] text-neutral-300">{isKo ? "시간 흐름 곡선" : "Time flow curve"}</p>
                      <svg viewBox="0 0 200 100" className="w-full">
                        <motion.path
                          d="M 10,70 Q 50,30 90,50 T 170,40"
                          stroke="#22c55e"
                          strokeWidth="2"
                          fill="none"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 2.5 }}
                        />
                        <rect x="10" y="85" width="40" height="3" fill="#22c55e" opacity="0.4" />
                        <rect x="70" y="85" width="40" height="3" fill="#737373" opacity="0.4" />
                        <rect x="130" y="85" width="40" height="3" fill="#3b82f6" opacity="0.4" />
                        <text x="30" y="98" fontSize="7" fill="#a3a3a3" textAnchor="middle">
                          {isKo ? "확장" : "Expand"}
                        </text>
                        <text x="90" y="98" fontSize="7" fill="#a3a3a3" textAnchor="middle">
                          {isKo ? "조정" : "Adjust"}
                        </text>
                        <text x="150" y="98" fontSize="7" fill="#a3a3a3" textAnchor="middle">
                          {isKo ? "안정" : "Stable"}
                        </text>
                      </svg>
                    </div>
                  )}
                  {idx === 3 && (
                    <div className="flex flex-col gap-4">
                      <p className="text-[11px] text-neutral-300">
                        {isKo ? "625억 조합 그리드" : "62.5B combinations grid"}
                      </p>
                      <svg viewBox="0 0 200 150" className="w-full">
                        {Array.from({ length: 6 }).map((_, i) =>
                          Array.from({ length: 8 }).map((_, j) => (
                            <motion.rect
                              key={`${i}-${j}`}
                              x={10 + j * 24}
                              y={10 + i * 24}
                              width="20"
                              height="20"
                              fill={i === 2 && j === 4 ? "#22c55e" : "#262626"}
                              stroke="#404040"
                              strokeWidth="0.5"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: (i + j) * 0.02 }}
                            />
                          )),
                        )}
                      </svg>
                    </div>
                  )}
                  {idx === 4 && (
                    <div className="flex flex-col gap-4">
                      <p className="text-[11px] text-neutral-300">{isKo ? "날짜별 타이밍 맵" : "Daily timing map"}</p>
                      <div className="grid grid-cols-7 gap-1">
                        {timingMap.map((cell) => (
                          <motion.div
                            key={cell.key}
                            className="aspect-square rounded-sm"
                            style={{ backgroundColor: cell.color, opacity: cell.opacity }}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: cell.key * 0.02 }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                  {idx === 5 && (
                    <div className="flex flex-col gap-4">
                      <p className="text-[11px] text-neutral-300">
                        {isKo ? "오행 패턴 다이어그램" : "Five elements diagram"}
                      </p>
                      <svg viewBox="0 0 200 200" className="w-full">
                        <motion.circle
                          cx="100"
                          cy="100"
                          r="60"
                          stroke="#404040"
                          fill="none"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 2 }}
                        />
                        {[0, 72, 144, 216, 288].map((angle, i) => {
                          const x = 100 + 60 * Math.cos((angle * Math.PI) / 180)
                          const y = 100 + 60 * Math.sin((angle * Math.PI) / 180)
                          const colors = ["#22c55e", "#3b82f6", "#a3a3a3", "#ef4444", "#f59e0b"]
                          return (
                            <motion.circle
                              key={i}
                              cx={x}
                              cy={y}
                              r="4"
                              fill={colors[i]}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: i * 0.2 }}
                            />
                          )
                        })}
                      </svg>
                    </div>
                  )}
                  {idx === 6 && (
                    <div className="flex flex-col gap-4">
                      <p className="text-[11px] text-neutral-300">
                        {isKo ? "통합 패턴 시스템" : "Integrated pattern system"}
                      </p>
                      <div className="flex flex-col gap-2">
                        {[
                          { ko: "개인 패턴", en: "Self" },
                          { ko: "관계 매트릭스", en: "Relations" },
                          { ko: "미래 흐름", en: "Future" },
                        ].map((item, i) => (
                          <motion.div
                            key={i}
                            className="flex items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-800/50 px-3 py-2"
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: i * 0.2 }}
                          >
                            <div className="h-2 w-2 rounded-full bg-emerald-400" />
                            <span className="text-[11px] text-neutral-300">{isKo ? item.ko : item.en}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        ))}

        <section id="why" className="border-b border-neutral-900">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <div className="mb-12 text-center">
              <span className="text-[10px] uppercase tracking-[0.26em] text-neutral-500">
                {isKo ? "차별점" : "What makes us different"}
              </span>
              <h2 className="mt-3 text-2xl font-semibold md:text-3xl">
                {isKo ? "왜 PATTERNED인가?" : "Why PATTERNED?"}
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/10">
                  <span className="text-xl">❌</span>
                </div>
                <h3 className="text-sm font-semibold text-neutral-200">
                  {isKo ? "전통 사주" : "Traditional fortune-telling"}
                </h3>
                <p className="text-[12px] leading-relaxed text-neutral-400">
                  {isKo
                    ? "우리의 패턴은 전통 사주와 달리, 데이터와 알고리즘을 기반으로 합니다."
                    : "Unlike traditional fortune-telling, our patterns are based on data and algorithms."}
                </p>
              </div>
              {/* Additional sections can be added here */}
            </div>
          </div>
        </section>

        <section id="cta" className="bg-neutral-900 py-16">
          <div className="mx-auto max-w-6xl px-4 text-center">
            <h2 className="text-2xl font-semibold md:text-3xl">{isKo ? "지금 시작해보세요!" : "Get started now!"}</h2>
            <p className="mt-3 text-[15px] text-neutral-300">
              {isKo ? "당신의 패턴을 이해하고 미래를 예측하세요." : "Understand your patterns and predict your future."}
            </p>
            <button
              onClick={() => scrollTo("hero")}
              className="mt-6 rounded-full bg-neutral-50 px-8 py-3 text-sm font-semibold text-neutral-950 hover:bg-neutral-200"
            >
              {isKo ? "처음으로 돌아가기" : "Go back to top"}
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}

export default PatternedLanding

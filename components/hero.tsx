"use client"

import type React from "react"

import { GL } from "./gl"
import { Pill } from "./pill"
import { ThemeToggle } from "@/components/theme-toggle"
import { useState, useMemo, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"

// 상수 데이터를 컴포넌트 외부로 이동하여 매 렌더링마다 재생성 방지
const ARCHETYPES = [
  { ko: "냉철한 전략가", en: "Cold strategist" },
  { ko: "열정적 개척자", en: "Energetic trailblazer" },
  { ko: "균형잡힌 중재자", en: "Balanced mediator" },
  { ko: "창의적 혁신가", en: "Creative innovator" },
  { ko: "신중한 계획가", en: "Prudent planner" },
  { ko: "카리스마 리더", en: "Charismatic leader" },
] as const

const DRIVES = [
  { ko: "성취", en: "Achievement" },
  { ko: "안정", en: "Stability" },
  { ko: "자율", en: "Autonomy" },
  { ko: "인정", en: "Recognition" },
  { ko: "성장", en: "Growth" },
] as const

const LENSES = [
  { ko: "현실", en: "Reality" },
  { ko: "가능성", en: "Possibility" },
  { ko: "사실", en: "Fact" },
  { ko: "패턴", en: "Pattern" },
] as const

const LOGICS = [
  { ko: "원칙", en: "Principle" },
  { ko: "공감", en: "Empathy" },
  { ko: "효율", en: "Efficiency" },
  { ko: "관계", en: "Relationship" },
] as const

const ACTIONS = [
  { ko: "주도", en: "Initiative" },
  { ko: "관찰", en: "Observation" },
  { ko: "계획", en: "Planning" },
  { ko: "즉흥", en: "Spontaneity" },
] as const

export function Hero({ lang, setLang }: { lang: "ko" | "en"; setLang: (lang: "ko" | "en") => void }) {
  const [hovering, setHovering] = useState(false)
  const [showPattern, setShowPattern] = useState(false)
  const [birthYear, setBirthYear] = useState("")
  const [birthMonth, setBirthMonth] = useState("")
  const [birthDay, setBirthDay] = useState("")
  const [birthHour, setBirthHour] = useState("")
  const [patternError, setPatternError] = useState("")
  const [patternResult, setPatternResult] = useState<{
    archetype: { ko: string; en: string }
    drive: { ko: string; en: string }
    lens: { ko: string; en: string }
    logic: { ko: string; en: string }
    action: { ko: string; en: string }
    phase: string
    tilt: number
  } | null>(null)
  const [email, setEmail] = useState("")
  const [emailError, setEmailError] = useState("")
  const [emailSubmitted, setEmailSubmitted] = useState(false)

  const isKo = lang === "ko"

  // 인라인 스타일 객체를 useMemo로 메모이제이션
  const heroStyle = useMemo(() => ({
    willChange: 'transform' as const,
    contain: 'layout style paint' as const
  }), [])

  const glContainerStyle = useMemo(() => ({
    willChange: 'transform' as const
  }), [])

  // 폰트 스타일 메모이제이션
  const headlineFontStyle = useMemo(() => ({
    fontFamily: isKo 
      ? 'var(--font-noto-sans-kr), "Noto Sans KR", sans-serif' 
      : '"Sentient", sans-serif',
    fontWeight: isKo ? 600 : 200
  }), [isKo])

  const bodyFontStyle = useMemo(() => (isKo ? { 
    fontFamily: 'var(--font-noto-sans-kr), "Noto Sans KR", sans-serif' 
  } : undefined), [isKo])

  const handlePatternSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setPatternError("")

    const year = Number.parseInt(birthYear, 10)
    const month = Number.parseInt(birthMonth, 10)
    const day = Number.parseInt(birthDay, 10)
    const hour = Number.parseInt(birthHour, 10)
    const currentYear = new Date().getFullYear()

    // NaN 체크 추가
    if (Number.isNaN(year) || !year || year < 1900 || year > currentYear) {
      setPatternError(isKo ? `올바른 연도 (1900-${currentYear})` : `Valid year (1900-${currentYear})`)
      return
    }
    if (Number.isNaN(month) || !month || month < 1 || month > 12) {
      setPatternError(isKo ? "올바른 월 (1-12)" : "Valid month (1-12)")
      return
    }
    if (Number.isNaN(day) || !day || day < 1 || day > 31) {
      setPatternError(isKo ? "올바른 일 (1-31)" : "Valid day (1-31)")
      return
    }
    if (Number.isNaN(hour) || hour < 0 || hour > 23) {
      setPatternError(isKo ? "올바른 시간 (0-23)" : "Valid hour (0-23)")
      return
    }

    const seed = year + month * 100 + day * 10000 + hour
    const tiltValue = 45 + ((seed * 23) % 40)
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

    // 배열 범위 체크 추가
    const archetypeIdx = Math.abs(seed % ARCHETYPES.length)
    const driveIdx = Math.abs((seed * 7) % DRIVES.length)
    const lensIdx = Math.abs((seed * 11) % LENSES.length)
    const logicIdx = Math.abs((seed * 13) % LOGICS.length)
    const actionIdx = Math.abs((seed * 17) % ACTIONS.length)

    const result = {
      archetype: ARCHETYPES[archetypeIdx],
      drive: DRIVES[driveIdx],
      lens: LENSES[lensIdx],
      logic: LOGICS[logicIdx],
      action: ACTIONS[actionIdx],
      tilt: tiltValue,
      phase: tiltPhase,
    }

    setPatternResult(result)
    setShowPattern(true)
  }, [birthYear, birthMonth, birthDay, birthHour, isKo])

  const handleEmailSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setEmailError("")

    if (!/.+@.+\..+/.test(email.trim())) {
      setEmailError(isKo ? "이메일 형식을 확인해주세요." : "Please check your email format.")
      return
    }

    setEmailSubmitted(true)
  }, [email, isKo])

  return (
    <div
      className="flex flex-col h-svh justify-between relative overflow-hidden bg-neutral-50 dark:bg-black"
      lang={lang}
      style={heroStyle}
    >
      <div className="absolute inset-0 z-0" style={glContainerStyle}>
        <GL hovering={hovering} />
      </div>

      <motion.header 
        className="sticky top-0 z-30 border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-black/80 backdrop-blur relative"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-900 text-xs font-semibold text-neutral-50">
              P
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xs uppercase tracking-[0.24em] text-neutral-600 dark:text-neutral-400">PATTERNED</span>
              <span className="text-[11px] text-neutral-500 dark:text-neutral-500">Pattern intelligence for humans</span>
            </div>
          </div>
          <nav className="hidden items-center gap-4 md:flex">
            {[
              { id: "hero", ko: "메인", en: "Home" },
              { id: "bridge1", ko: "패턴", en: "Patterns" },
              { id: "why", ko: "차별점", en: "Why" },
              { id: "cta", ko: "시작", en: "Start" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  const el = document.getElementById(item.id)
                  if (el) el.scrollIntoView({ behavior: "smooth" })
                }}
                aria-label={isKo ? `${item.ko}로 이동` : `Navigate to ${item.en}`}
                className="rounded-full px-3 py-1 text-[11px] text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors"
              >
                {isKo ? item.ko : item.en}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <div className="flex gap-1 rounded-full border border-neutral-300 bg-neutral-50 p-1 dark:border-neutral-700 dark:bg-neutral-900">
              <button
                className={`rounded-full px-3 py-1 text-xs transition-colors ${
                  isKo ? "bg-neutral-900 text-neutral-50 dark:bg-neutral-50 dark:text-neutral-900" : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                }`}
                onClick={() => setLang("ko")}
                aria-label="한국어로 변경"
                aria-pressed={isKo}
              >
                KR
              </button>
              <button
                className={`rounded-full px-3 py-1 text-xs transition-colors ${
                  !isKo ? "bg-neutral-900 text-neutral-50 dark:bg-neutral-50 dark:text-neutral-900" : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                }`}
                onClick={() => setLang("en")}
                aria-label="Switch to English"
                aria-pressed={!isKo}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <div id="hero" className="pb-16 mt-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Pill className="mb-6">{isKo ? "너는 패턴드되어 있다" : "You are patterned."}</Pill>
        </motion.div>
        <motion.h1 
          className="text-4xl sm:text-5xl md:text-6xl tracking-tight" 
          style={headlineFontStyle}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {isKo ? "타고난 패턴이 모든 것을 말해준다" : "Your pattern reveals everything"}
        </motion.h1>
        <motion.p 
          className={`text-sm sm:text-base text-foreground/70 text-balance mt-6 max-w-[520px] mx-auto leading-relaxed ${
            isKo ? '' : 'font-mono'
          }`}
          style={bodyFontStyle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {isKo ? "나·관계·미래. 모두 같은 구조다." : "Self. Relationships. Future. One structure."}
        </motion.p>

        <motion.form 
          onSubmit={handlePatternSubmit} 
          className="flex flex-col items-center gap-4 mt-8 max-w-2xl mx-auto px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="flex flex-wrap gap-2 justify-center">
            <input
              type="number"
              value={birthYear}
              onChange={(e) => setBirthYear(e.target.value)}
              placeholder={isKo ? "연도" : "Year"}
              className="min-w-[100px] flex-1 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-2.5 text-xs text-neutral-900 dark:text-neutral-50 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:border-amber-500 focus:outline-none transition-all duration-300"
              style={bodyFontStyle}
            />
            <input
              type="number"
              value={birthMonth}
              onChange={(e) => setBirthMonth(e.target.value)}
              placeholder={isKo ? "월" : "Month"}
              className="w-20 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-2.5 text-xs text-neutral-900 dark:text-neutral-50 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:border-amber-500 focus:outline-none transition-all duration-300"
              style={bodyFontStyle}
            />
            <input
              type="number"
              value={birthDay}
              onChange={(e) => setBirthDay(e.target.value)}
              placeholder={isKo ? "일" : "Day"}
              className="w-20 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-2.5 text-xs text-neutral-900 dark:text-neutral-50 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:border-amber-500 focus:outline-none transition-all duration-300"
              style={bodyFontStyle}
            />
            <input
              type="number"
              value={birthHour}
              onChange={(e) => setBirthHour(e.target.value)}
              placeholder={isKo ? "시" : "Hour"}
              className="w-20 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-2.5 text-xs text-neutral-900 dark:text-neutral-50 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:border-amber-500 focus:outline-none transition-all duration-300"
              style={bodyFontStyle}
            />
            <motion.button
              type="submit"
              className="rounded-full bg-neutral-900 dark:bg-neutral-50 px-5 py-2.5 text-xs font-semibold text-neutral-50 dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              style={bodyFontStyle}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isKo ? "패턴 보기" : "See Pattern"}
            </motion.button>
          </div>
          <AnimatePresence>
            {patternError && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-[11px] text-red-400"
                style={bodyFontStyle}
              >
                {patternError}
              </motion.p>
            )}
          </AnimatePresence>
          <p 
            className="text-[11px] text-neutral-500 mt-2"
            style={bodyFontStyle}
          >
            {isKo ? "즉시 확인. 저장 안됨." : "Instant. Nothing saved."}
          </p>
        </motion.form>

        <motion.form 
          onSubmit={handleEmailSubmit} 
          className="mt-6 flex max-w-md mx-auto flex-col gap-3 px-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="flex-1">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setEmailSubmitted(false)
                setEmailError("")
              }}
              placeholder={isKo ? "출시 알림" : "Early access"}
              className="w-full rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-2.5 text-xs text-neutral-900 dark:text-neutral-50 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:border-amber-500 focus:outline-none transition-all duration-300"
              style={bodyFontStyle}
            />
            <AnimatePresence mode="wait">
              {emailError && (
                <motion.p
                  key="email-error"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-1 text-[11px] text-red-600"
                  style={bodyFontStyle}
                >
                  {emailError}
                </motion.p>
              )}
              {!emailError && emailSubmitted && (
                <motion.p
                  key="email-success"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-1 text-[11px] text-emerald-600"
                  style={bodyFontStyle}
                >
                  {isKo ? "완료" : "Done"}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          <motion.button
            type="submit"
            className="rounded-full bg-neutral-900 dark:bg-neutral-50 px-5 py-2.5 text-xs font-semibold text-neutral-50 dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
            style={bodyFontStyle}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isKo ? "알림 받기" : "Notify"}
          </motion.button>
        </motion.form>

        <AnimatePresence>
          {showPattern && patternResult && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="mt-6 max-w-2xl mx-auto rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-[1px] shadow-lg"
            >
              <div className="rounded-[1.9rem] bg-white dark:bg-neutral-950 p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
                    {isKo ? "나의 패턴" : "Your pattern"}
                  </span>
                  <button
                    onClick={() => setShowPattern(false)}
                    className="text-[11px] text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100"
                  >
                    ✕
                  </button>
                </div>
                <h3 className="mb-1 text-xl font-semibold text-neutral-900 dark:text-neutral-50">
                  {isKo ? patternResult.archetype.ko : patternResult.archetype.en}
                </h3>
                <p className="mb-4 text-[11px] text-neutral-600 dark:text-neutral-400">
                  {isKo
                    ? `드라이브: ${patternResult.drive.ko} · 렌즈: ${patternResult.lens.ko} · 로직: ${patternResult.logic.ko} · 액션: ${patternResult.action.ko}`
                    : `Drive: ${patternResult.drive.en} · Lens: ${patternResult.lens.en} · Logic: ${patternResult.logic.en} · Action: ${patternResult.action.en}`}
                </p>
                <div className="mb-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-neutral-600 dark:text-neutral-400">
                      {isKo ? "현재 기울기" : "Current tilt"}
                    </span>
                    <span className="rounded-full bg-neutral-100 dark:bg-neutral-800 px-2 py-1 text-[10px] text-neutral-700 dark:text-neutral-300">
                      {patternResult.phase}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-[3px] flex-1 rounded-full bg-neutral-200 dark:bg-neutral-800">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${patternResult.tilt}%` }}
                        transition={{ duration: 1 }}
                        className="h-[3px] rounded-full bg-gradient-to-r from-amber-400 via-emerald-400 to-emerald-500"
                      />
                    </div>
                    <span className="text-[10px] text-neutral-600 dark:text-neutral-400">+{patternResult.tilt}%</span>
                  </div>
                </div>
                <div className="border-t border-neutral-200 dark:border-neutral-800 pt-4">
                  <div className="mb-4 grid gap-3 text-[11px] text-neutral-700 dark:text-neutral-300 sm:grid-cols-2">
                    <div>
                      <p className="mb-1 font-semibold text-neutral-900 dark:text-neutral-50">{isKo ? "분석" : "Analysis"}</p>
                      <p className="text-neutral-600 dark:text-neutral-400">
                        {isKo
                          ? `${patternResult.drive.ko} 드라이브가 ${patternResult.lens.ko} 렌즈를 통해 ${patternResult.logic.ko} 로직으로 이어지고, ${patternResult.action.ko} 액션으로 나타난다. 내면 구조를 보여준다.`
                          : `${patternResult.drive.en.toLowerCase()} drive flows through ${patternResult.lens.en.toLowerCase()} lens into ${patternResult.logic.en.toLowerCase()} logic, expressed as ${patternResult.action.en.toLowerCase()} action. Inner structure revealed.`}
                      </p>
                    </div>
                    <div>
                      <p className="mb-1 font-semibold text-neutral-900 dark:text-neutral-50">{isKo ? "관계" : "Relationships"}</p>
                      <p className="text-neutral-600 dark:text-neutral-400">
                        {isKo
                          ? `나의 ${patternResult.drive.ko}·${patternResult.lens.ko}·${patternResult.logic.ko}·${patternResult.action.ko} × 상대의 패턴. 에너지 상승·소모의 원인이다.`
                          : `My ${patternResult.drive.en}·${patternResult.lens.en}·${patternResult.logic.en}·${patternResult.action.en} × Their pattern. Source of energy rise and drain.`}
                      </p>
                    </div>
                    <div>
                      <p className="mb-1 font-semibold text-neutral-900 dark:text-neutral-50">{isKo ? "예측" : "Prediction"}</p>
                      <p className="text-neutral-600 dark:text-neutral-400">
                        {isKo
                          ? `${patternResult.phase} 흐름 × ${patternResult.drive.ko} 드라이브 → 부·커리어·시도. 성공 확률의 기울기.`
                          : `${patternResult.phase} flow × ${patternResult.drive.en.toLowerCase()} drive → money·work·bets. Odds tilted.`}
                      </p>
                    </div>
                    <div>
                      <p className="mb-1 font-semibold text-neutral-900 dark:text-neutral-50">{isKo ? "조언" : "Guidance"}</p>
                      <p className="text-neutral-600 dark:text-neutral-400">
                        {isKo
                          ? `${patternResult.drive.ko} 드라이브에 맞춰 ${patternResult.action.ko} 액션으로. 오늘 할 것·미룰 것. 방향을 잡는 나침반이다.`
                          : `Align ${patternResult.action.en.toLowerCase()} action with ${patternResult.drive.en.toLowerCase()} drive. Do today. Wait later. Compass for direction.`}
                      </p>
                    </div>
                  </div>
                  <p className="mb-4 text-[11px] text-neutral-600 dark:text-neutral-400">
                    {isKo
                      ? "체험 버전. 전체 리포트는 625억 조합 구조로 정리된다."
                      : "Preview. Full report: 62.5B-combination structure."}
                  </p>
                  <button className="w-full rounded-full bg-neutral-900 px-4 py-2.5 text-xs font-semibold text-neutral-50 hover:bg-neutral-800">
                    {isKo ? "전체 리포트" : "Full Report"}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

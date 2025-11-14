"use client"

export function CTA({ lang }: { lang: "ko" | "en" }) {
  const isKo = lang === "ko"

  const scrollToHero = () => {
    const hero = document.getElementById("hero")
    if (hero) {
      hero.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="cta" lang={lang} className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 py-16 relative z-10">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <div>
          <span className="text-[10px] uppercase tracking-[0.26em] text-neutral-500">
            {isKo ? "마지막 질문" : "One last question"}
          </span>
          <h2 
            className="mt-3 text-2xl font-semibold md:text-3xl text-neutral-900 dark:text-neutral-50" 
            style={{ 
              fontFamily: isKo 
                ? 'var(--font-noto-sans-kr), "Noto Sans KR", sans-serif' 
                : '"Sentient", sans-serif',
              fontWeight: isKo ? 600 : 200
            }}
          >
            {isKo ? "패턴을 모른 채, 같은 패턴을 반복할 것인가?" : "Will you repeat the same pattern without ever seeing it?"}
          </h2>
          <p 
            className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 md:text-[15px]"
            style={isKo ? { fontFamily: 'var(--font-noto-sans-kr), "Noto Sans KR", sans-serif' } : undefined}
          >
            {isKo
              ? "나·주변·시간. 한 언어로 보여준다. 지금 읽어라."
              : "Self. Others. Time. One language. Read it now."}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              onClick={scrollToHero}
              aria-label={isKo ? "패턴 열기" : "Reveal pattern"}
              className="rounded-full bg-neutral-900 px-8 py-3 text-sm font-semibold text-neutral-50 hover:bg-neutral-800 transition-colors"
            >
              {isKo ? "패턴 열기" : "Reveal pattern"}
            </button>
            <a
              href={process.env.NEXT_PUBLIC_APP_URL || "#"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={isKo ? "앱 보기" : "View app"}
              className="rounded-full border border-neutral-300 bg-white px-8 py-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-50 transition-colors inline-block"
            >
              {isKo ? "앱 보기" : "View app"}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}


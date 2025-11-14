"use client"

export function Footer({ lang }: { lang?: "ko" | "en" }) {
  const isKo = lang === "ko"
  return (
    <footer lang={lang} className="border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black py-8 relative z-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-neutral-500 dark:text-neutral-400">PATTERNED © 2025</p>
          <div className="flex gap-6">
            <a 
              href="mailto:privacy@patterned.ai"
              className="text-xs text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
            >
              {isKo ? "개인정보처리방침" : "Privacy"}
            </a>
            <a 
              href="mailto:terms@patterned.ai"
              className="text-xs text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
            >
              {isKo ? "이용약관" : "Terms"}
            </a>
            <a 
              href="mailto:contact@patterned.ai"
              className="text-xs text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
            >
              {isKo ? "문의" : "Contact"}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}


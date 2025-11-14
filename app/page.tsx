"use client"

import { Hero } from "@/components/hero"
import BridgeSections from "@/components/bridge-sections"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"
import { Leva } from "leva"
import { useState } from "react"

export default function Home() {
  const [lang, setLang] = useState<"ko" | "en">("ko")

  return (
    <>
      <Hero lang={lang} setLang={setLang} />
      <BridgeSections lang={lang} />
      <CTA lang={lang} />
      <Footer lang={lang} />
      <Leva hidden />
    </>
  )
}

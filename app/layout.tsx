import type React from "react"
import type { Metadata } from "next"
import { Geist_Mono, Noto_Sans_KR } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "PATTERNED | Pattern Intelligence for Humans",
  description:
    "Understand yourself, decode relationships, and prepare for the future through one unified pattern system.",
  generator: "v0.app",
  openGraph: {
    title: "PATTERNED | Pattern Intelligence for Humans",
    description: "Understand yourself, decode relationships, and prepare for the future through one unified pattern system.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PATTERNED | Pattern Intelligence for Humans",
    description: "Understand yourself, decode relationships, and prepare for the future through one unified pattern system.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistMono.variable} ${notoSansKR.variable} font-mono antialiased`} suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}

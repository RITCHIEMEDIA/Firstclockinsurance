import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Header from "@/components/header"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"

const inter = Inter({ subsets: ["latin"] })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "FirstClock Insurance Brokers - Professional Insurance Solutions",
  description:
    "Professional insurance brokerage services for commercial, fleet, private client, crime, and cyber insurance. FCA regulated, BIBA member.",
  generator: "v0.app",
  keywords: "insurance broker, commercial insurance, fleet insurance, private client insurance",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <Header />
        {children}
        <Footer />
        <ScrollToTop />
        <Analytics />
      </body>
    </html>
  )
}

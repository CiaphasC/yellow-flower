import type React from "react"
import type { Metadata } from "next"

import "./globals.css"

import { Crimson_Text, Cormorant_Garamond } from 'next/font/google'

const crimsonText = Crimson_Text({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-crimson",
  display: "swap",
})

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Flores amarillas para Cherry",
  description: "Que cada pétalo te recuerde lo mucho que iluminas mi vida",
  openGraph: {
    title: "Flores amarillas para Cherry",
    description: "Que cada pétalo te recuerde lo mucho que iluminas mi vida",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${crimsonText.variable} ${cormorant.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  )
}

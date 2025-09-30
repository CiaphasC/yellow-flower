"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { siteData } from "@/data/data"
import LetterOrnaments from "./LetterOrnaments"
import EnvelopeWrapper from "./EnvelopeWrapper"

export default function MessageSection() {
  const { title, paragraphs } = siteData.letter

  return (
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl md:text-7xl font-serif font-semibold text-gray-900 mb-4 text-balance leading-tight bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-600 bg-clip-text text-transparent">
          {title}
        </h2>
      </motion.div>

      <EnvelopeWrapper>
        <Card className="max-w-4xl mx-auto border-none shadow-2xl overflow-hidden bg-gradient-to-br from-amber-50 via-yellow-50 to-white">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500" />

          <CardContent className="relative p-8 md:p-16">
            <LetterOrnaments />

            <div className="space-y-6 relative z-10">
              {paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className={`
                  text-lg md:text-xl leading-relaxed
                  ${index === 0 ? "font-serif font-semibold text-2xl md:text-3xl text-amber-700" : ""}
                  ${index === paragraphs.length - 2 ? "font-serif italic text-amber-600 mt-8" : ""}
                  ${index === paragraphs.length - 1 ? "font-serif italic text-amber-600" : ""}
                  ${index > 0 && index < paragraphs.length - 2 ? "text-gray-700 text-pretty" : ""}
                `}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="mt-12 flex justify-center gap-4 relative z-10"
            >
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="text-4xl animate-bounce"
                  style={{
                    animationDelay: `${i * 0.2}s`,
                    animationDuration: "2s",
                  }}
                >
                  🌻
                </div>
              ))}
            </motion.div>
          </CardContent>
        </Card>
      </EnvelopeWrapper>
    </div>
  )
}

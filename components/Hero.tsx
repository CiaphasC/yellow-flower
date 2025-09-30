"use client"

import { motion } from "framer-motion"
import { ArrowDown, Heart } from "lucide-react"
import { siteData } from "@/data/data"

export default function Hero() {
  const scrollToSection = (id: string) => {
    console.log("[v0] Botón clickeado, buscando elemento:", id)

    const element = document.getElementById(id)

    if (!element) {
      console.log("[v0] ERROR: Elemento no encontrado con id:", id)
      return
    }

    console.log("[v0] Elemento encontrado:", element)

    // Método 1: Obtener la posición exacta del elemento
    const elementPosition = element.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.pageYOffset - 80 // 80px para compensar el header

    console.log("[v0] Posición del elemento:", elementPosition)
    console.log("[v0] Offset calculado:", offsetPosition)
    console.log("[v0] Scroll actual:", window.pageYOffset)

    // Método 2: Usar window.scrollTo (más confiable)
    try {
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
      console.log("[v0] Scroll iniciado con window.scrollTo")
    } catch (error) {
      console.log("[v0] Error con window.scrollTo, intentando scrollIntoView:", error)
      // Fallback a scrollIntoView
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  const { title, subtitle, ctaButton } = siteData.hero

  return (
    <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
      <div className="container mx-auto px-4 text-center pointer-events-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-serif font-semibold mb-8 text-balance leading-tight tracking-tight bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 bg-clip-text text-transparent animate-shimmer"
          style={{
            backgroundSize: "200% auto",
          }}
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-2xl md:text-3xl text-gray-800 mb-12 max-w-3xl mx-auto text-pretty font-light leading-relaxed"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="flex items-center justify-center"
        >
          <motion.button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              console.log("[v0] Click detectado en el botón")
              scrollToSection("carta")
            }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group relative overflow-hidden backdrop-blur-xl bg-white/20 text-gray-900 font-bold text-xl px-12 py-6 rounded-full shadow-2xl hover:shadow-yellow-400/60 transition-all duration-300 border-2 border-white/40 hover:border-yellow-300/60"
            style={{
              background: "linear-gradient(135deg, rgba(255, 255, 255, 0.3), rgba(255, 215, 0, 0.2))",
            }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
              animate={{
                x: ["-100%", "200%"],
              }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 3,
                ease: "easeInOut",
              }}
            />

            <span className="relative flex items-center gap-3 drop-shadow-lg">
              <Heart className="w-6 h-6 fill-yellow-500 text-yellow-500 animate-pulse" />
              {ctaButton}
              <Heart className="w-6 h-6 fill-yellow-500 text-yellow-500 animate-pulse" />
            </span>

            <motion.div
              className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full shadow-lg shadow-yellow-400/50"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [1, 0.5, 1],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute -bottom-1 -left-1 w-3 h-3 bg-amber-400 rounded-full shadow-lg shadow-amber-400/50"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [1, 0.5, 1],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 1,
              }}
            />
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ArrowDown className="w-8 h-8 text-yellow-600 animate-bounce" />
        </motion.div>
      </div>
    </div>
  )
}

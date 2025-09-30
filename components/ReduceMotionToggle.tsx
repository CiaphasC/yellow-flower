"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Zap, ZapOff } from "lucide-react"

export default function ReduceMotionToggle() {
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    // Check system preference
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduceMotion(mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => {
      setReduceMotion(e.matches)
    }

    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [])

  const toggleMotion = () => {
    const newValue = !reduceMotion
    setReduceMotion(newValue)

    // Apply to document
    if (newValue) {
      document.documentElement.classList.add("reduce-motion")
    } else {
      document.documentElement.classList.remove("reduce-motion")
    }
  }

  return (
    <Button
      onClick={toggleMotion}
      variant="outline"
      size="icon"
      className="fixed bottom-6 right-6 z-50 bg-white/90 backdrop-blur-sm border-2 border-yellow-300 rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-all"
      aria-label={reduceMotion ? "Activar animaciones" : "Reducir animaciones"}
    >
      {reduceMotion ? <ZapOff className="w-6 h-6 text-gray-700" /> : <Zap className="w-6 h-6 text-yellow-600" />}
    </Button>
  )
}

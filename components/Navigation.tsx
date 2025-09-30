"use client"

import { useState, useEffect } from "react"
import { Flower2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteData } from "@/data/data"

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  const { brandName, menuItems, ctaButton } = siteData.navigation

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <button
          onClick={() => scrollToSection("hero")}
          className="flex items-center gap-2 text-xl font-serif font-bold text-gray-800 hover:text-yellow-600 transition-colors"
        >
          <Flower2 className="w-6 h-6 text-yellow-500" />
          <span>{brandName}</span>
        </button>

        <div className="hidden md:flex items-center gap-6">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id === "mensaje" ? "carta" : item.id)}
              className={`text-sm font-medium transition-colors ${
                item.id === "mensaje"
                  ? "bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 bg-clip-text text-transparent animate-shimmer font-bold"
                  : "text-gray-700 hover:text-yellow-600"
              }`}
              style={
                item.id === "mensaje"
                  ? {
                      backgroundSize: "200% auto",
                    }
                  : undefined
              }
            >
              {item.label}
            </button>
          ))}
        </div>

        <Button
          onClick={() => scrollToSection("carta")}
          className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-medium"
        >
          {ctaButton}
        </Button>
      </div>
    </nav>
  )
}

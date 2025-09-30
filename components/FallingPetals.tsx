"use client"

import { useEffect, useState } from "react"

interface Petal {
  id: number
  left: number
  delay: number
  duration: number
  size: number
}

export default function FallingPetals() {
  const [petals, setPetals] = useState<Petal[]>([])

  useEffect(() => {
    const petalCount = window.innerWidth < 768 ? 10 : 15
    const newPetals: Petal[] = Array.from({ length: petalCount }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 8 + Math.random() * 6,
      size: 8 + Math.random() * 8,
    }))
    setPetals(newPetals)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden" style={{ willChange: "transform" }}>
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute -top-20 animate-fall"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
            willChange: "transform",
            transform: "translateZ(0)",
          }}
        >
          <svg
            width={petal.size}
            height={petal.size}
            viewBox="0 0 20 20"
            className="animate-spin-slow opacity-70"
            style={{
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          >
            <ellipse cx="10" cy="10" rx="8" ry="4" fill="#ffd700" opacity="0.9" />
            <ellipse cx="10" cy="10" rx="4" ry="8" fill="#ffdb00" opacity="0.8" />
          </svg>
        </div>
      ))}
    </div>
  )
}

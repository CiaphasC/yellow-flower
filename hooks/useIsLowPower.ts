"use client"

import { useState, useEffect } from "react"

export function useIsLowPower() {
  const [isLowPower, setIsLowPower] = useState(false)

  useEffect(() => {
    // Check for low power mode indicators
    const checkLowPower = () => {
      // Check for reduced motion preference
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

      // Check for low-end device (simple heuristic)
      const isLowEndDevice = navigator.hardwareConcurrency ? navigator.hardwareConcurrency <= 4 : false

      // Check for mobile device
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)

      setIsLowPower(prefersReducedMotion || (isLowEndDevice && isMobile))
    }

    checkLowPower()
  }, [])

  return isLowPower
}

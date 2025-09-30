"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface EnvelopeWrapperProps {
  children: React.ReactNode
}

const BotanicalOrnament = ({
  position,
  delay = 0,
}: { position: "top-left" | "top-right" | "bottom-left" | "bottom-right"; delay?: number }) => {
  const positionClasses = {
    "top-left": "-top-24 -left-24",
    "top-right": "-top-24 -right-24",
    "bottom-left": "-bottom-20 -left-20",
    "bottom-right": "-bottom-20 -right-20",
  }

  const isTop = position.includes("top")
  const isLeft = position.includes("left")

  return (
    <motion.div
      className={`absolute ${positionClasses[position]} w-48 h-48 opacity-70 pointer-events-none hidden md:block`}
      animate={{
        y: [0, -10, 0],
        rotate: [0, isLeft ? -3 : 3, 0],
      }}
      transition={{
        duration: 6,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
        delay: delay,
      }}
    >
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {/* Main flowing branch */}
        <motion.path
          d={
            isTop
              ? isLeft
                ? "M 10 190 Q 30 160, 45 130 Q 60 100, 70 70 Q 80 40, 95 10"
                : "M 190 190 Q 170 160, 155 130 Q 140 100, 130 70 Q 120 40, 105 10"
              : isLeft
                ? "M 100 10 Q 80 40, 65 70 Q 50 100, 35 130"
                : "M 100 10 Q 120 40, 135 70 Q 150 100, 165 130"
          }
          stroke="#2d5016"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.5, delay: delay }}
        />

        {/* Elegant leaves with veins */}
        {isTop ? (
          <>
            {/* Leaf 1 - detailed with vein */}
            <motion.g
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{ duration: 0.8, delay: delay + 1 }}
            >
              <motion.path
                d={
                  isLeft
                    ? "M 45 130 Q 25 125, 15 130 Q 25 135, 45 130 Z"
                    : "M 155 130 Q 175 125, 185 130 Q 175 135, 155 130 Z"
                }
                fill="#4a7c2c"
                opacity="0.85"
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: delay + 1,
                }}
              />
              <motion.path
                d={isLeft ? "M 45 130 L 25 130" : "M 155 130 L 175 130"}
                stroke="#2d5016"
                strokeWidth="1"
                opacity="0.6"
              />
            </motion.g>

            {/* Leaf 2 - larger, more elegant */}
            <motion.g
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{ duration: 0.8, delay: delay + 1.3 }}
            >
              <motion.path
                d={
                  isLeft
                    ? "M 70 70 Q 45 65, 30 75 Q 35 85, 50 88 Q 60 85, 70 70 Z"
                    : "M 130 70 Q 155 65, 170 75 Q 165 85, 150 88 Q 140 85, 130 70 Z"
                }
                fill="#5a8f3a"
                opacity="0.9"
                animate={{
                  scale: [1, 1.08, 1],
                  rotate: [0, isLeft ? -5 : 5, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: delay + 1.5,
                }}
              />
              <motion.path
                d={isLeft ? "M 70 70 Q 55 75, 40 78" : "M 130 70 Q 145 75, 160 78"}
                stroke="#2d5016"
                strokeWidth="1"
                opacity="0.6"
              />
            </motion.g>

            {/* Delicate flower bud */}
            <motion.g
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{ duration: 0.8, delay: delay + 1.8 }}
            >
              <motion.circle
                cx={isLeft ? "95" : "105"}
                cy="10"
                r="8"
                fill="#f59e0b"
                opacity="0.8"
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: delay + 2,
                }}
              />
              {[0, 72, 144, 216, 288].map((angle, i) => (
                <motion.ellipse
                  key={i}
                  cx={isLeft ? "95" : "105"}
                  cy="10"
                  rx="4"
                  ry="8"
                  fill="#fbbf24"
                  opacity="0.7"
                  style={{ transformOrigin: `${isLeft ? 95 : 105}px 10px` }}
                  transform={`rotate(${angle} ${isLeft ? 95 : 105} 10)`}
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                    delay: delay + 2 + i * 0.1,
                  }}
                />
              ))}
            </motion.g>

            {/* Small decorative leaves along branch */}
            <motion.ellipse
              cx={isLeft ? "60" : "140"}
              cy="100"
              rx="8"
              ry="4"
              fill="#4a7c2c"
              opacity="0.75"
              style={{ transformOrigin: `${isLeft ? 60 : 140}px 100px` }}
              transform={`rotate(${isLeft ? -45 : 45} ${isLeft ? 60 : 140} 100)`}
              initial={{ scale: 0 }}
              animate={{
                scale: [0, 1, 1],
                rotate: [isLeft ? -45 : 45, isLeft ? -50 : 50, isLeft ? -45 : 45],
              }}
              transition={{
                duration: 4,
                delay: delay + 1.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
          </>
        ) : (
          <>
            {/* Root-like flowing tendrils */}
            <motion.path
              d={
                isLeft
                  ? "M 100 10 Q 85 30, 75 50 Q 65 70, 55 90 Q 45 110, 35 130"
                  : "M 100 10 Q 115 30, 125 50 Q 135 70, 145 90 Q 155 110, 165 130"
              }
              stroke="#3d6b1f"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2.5, delay: delay + 0.3 }}
            />

            {/* Small leaves on roots */}
            {[50, 90].map((cy, i) => (
              <motion.g key={i}>
                <motion.ellipse
                  cx={isLeft ? 75 - i * 10 : 125 + i * 10}
                  cy={cy}
                  rx="6"
                  ry="3"
                  fill="#4a7c2c"
                  opacity="0.7"
                  style={{ transformOrigin: `${isLeft ? 75 - i * 10 : 125 + i * 10}px ${cy}px` }}
                  transform={`rotate(${isLeft ? -30 : 30} ${isLeft ? 75 - i * 10 : 125 + i * 10} ${cy})`}
                  initial={{ scale: 0 }}
                  animate={{
                    scale: [0, 1, 1],
                    rotate: [isLeft ? -30 : 30, isLeft ? -35 : 35, isLeft ? -30 : 30],
                  }}
                  transition={{
                    duration: 4,
                    delay: delay + 1.2 + i * 0.3,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                />
              </motion.g>
            ))}
          </>
        )}

        {/* Flowing vine accent */}
        <motion.path
          d={
            isTop
              ? isLeft
                ? "M 70 70 Q 55 60, 45 55 Q 35 50, 28 48"
                : "M 130 70 Q 145 60, 155 55 Q 165 50, 172 48"
              : isLeft
                ? "M 65 70 Q 50 75, 40 82"
                : "M 135 70 Q 150 75, 160 82"
          }
          stroke="#5a8f3a"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="2,3"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{
            pathLength: 1,
            opacity: [0, 0.6, 0.6],
          }}
          transition={{
            duration: 2,
            delay: delay + 1.8,
          }}
        />
      </svg>
    </motion.div>
  )
}

export default function EnvelopeWrapper({ children }: EnvelopeWrapperProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleOpenEnvelope = () => {
    setIsOpen(true)
  }

  return (
    <div className="relative">
      <BotanicalOrnament position="top-left" delay={0.3} />
      <BotanicalOrnament position="top-right" delay={0.5} />
      <BotanicalOrnament position="bottom-left" delay={0.7} />
      <BotanicalOrnament position="bottom-right" delay={0.9} />

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.6 }}
            className="relative max-w-4xl mx-auto"
          >
            {/* Envelope */}
            <motion.div
              className="relative bg-gradient-to-br from-amber-50 via-yellow-50 to-amber-100/50 rounded-lg shadow-2xl p-8 md:p-16 border-2 border-amber-200/60"
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Envelope texture lines */}
              <div className="absolute inset-0 opacity-5 pointer-events-none">
                <svg width="100%" height="100%" className="w-full h-full">
                  <pattern id="envelope-texture" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <line x1="0" y1="0" x2="20" y2="20" stroke="#d97706" strokeWidth="0.5" />
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#envelope-texture)" />
                </svg>
              </div>

              {/* Flap decoration */}
              <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-amber-200/30 to-transparent pointer-events-none" />

              {/* Decorative corner elements */}
              <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-amber-400/50 opacity-60" />
              <div className="absolute top-4 right-4 w-16 h-16 border-r-2 border-t-2 border-amber-400/50 opacity-60" />
              <div className="absolute bottom-4 left-4 w-16 h-16 border-l-2 border-b-2 border-amber-400/50 opacity-60" />
              <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-amber-400/50 opacity-60" />

              {/* Envelope content preview */}
              <div className="text-center space-y-6 relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="font-serif text-2xl md:text-4xl text-amber-800 italic"
                >
                  Para Cherry
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                  className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-amber-400 to-transparent"
                />

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                  className="font-serif text-lg md:text-xl text-amber-700 max-w-md mx-auto"
                >
                  Una carta especial te espera
                </motion.div>

                {/* Wax Seal */}
                <motion.button
                  onClick={handleOpenEnvelope}
                  className="relative mx-auto mt-12 cursor-pointer group focus:outline-none focus:ring-4 focus:ring-amber-500/30 rounded-full"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.8, delay: 1.2, type: "spring", stiffness: 200 }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Abrir carta"
                >
                  <svg width="120" height="120" viewBox="0 0 120 120" className="drop-shadow-xl">
                    {/* Wax seal base */}
                    <motion.circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="url(#wax-gradient)"
                      className="transition-all duration-300"
                      animate={{
                        filter: [
                          "drop-shadow(0 4px 8px rgba(217, 119, 6, 0.4))",
                          "drop-shadow(0 6px 12px rgba(217, 119, 6, 0.5))",
                          "drop-shadow(0 4px 8px rgba(217, 119, 6, 0.4))",
                        ],
                      }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                    />
                    <defs>
                      {/* Updated wax seal gradient */}
                      <radialGradient id="wax-gradient" cx="40%" cy="40%">
                        <stop offset="0%" stopColor="#f59e0b" />
                        <stop offset="50%" stopColor="#d97706" />
                        <stop offset="100%" stopColor="#b45309" />
                      </radialGradient>
                    </defs>

                    {/* Wax texture */}
                    <circle cx="60" cy="60" r="50" fill="url(#wax-texture)" opacity="0.3" />
                    <defs>
                      <pattern id="wax-texture" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
                        <circle cx="2" cy="2" r="1" fill="#000" opacity="0.1" />
                      </pattern>
                    </defs>

                    {/* Seal design - flower/heart motif */}
                    <g transform="translate(60, 60)">
                      {/* Center heart */}
                      <path
                        d="M 0 -8 C -4 -12, -8 -12, -10 -8 C -12 -4, -12 0, 0 8 C 12 0, 12 -4, 10 -8 C 8 -12, 4 -12, 0 -8 Z"
                        fill="#fffbeb"
                        opacity="0.9"
                      />

                      {/* Petals around */}
                      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                        <ellipse
                          key={i}
                          cx="0"
                          cy="-20"
                          rx="6"
                          ry="10"
                          fill="#fffbeb"
                          opacity="0.8"
                          transform={`rotate(${angle})`}
                        />
                      ))}

                      {/* Center dot */}
                      <circle cx="0" cy="0" r="3" fill="#fffbeb" opacity="0.9" />
                    </g>

                    {/* Shine effect */}
                    <ellipse cx="45" cy="45" rx="20" ry="15" fill="white" opacity="0.2" transform="rotate(-30 45 45)" />
                  </svg>

                  {/* Updated text color */}
                  <motion.div
                    className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-amber-700 font-serif whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 2, delay: 2, repeat: Number.POSITIVE_INFINITY, repeatDelay: 3 }}
                  >
                    Click para abrir
                  </motion.div>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="letter"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

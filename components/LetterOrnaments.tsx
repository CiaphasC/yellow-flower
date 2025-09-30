"use client"

import { motion } from "framer-motion"

export default function LetterOrnaments() {
  return (
    <>
      {/* Top Left Ornament */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        className="absolute -top-8 -left-8 w-32 h-32 md:w-48 md:h-48 pointer-events-none"
        style={{ willChange: "transform", transform: "translateZ(0)" }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Main vine */}
          <motion.path
            d="M 10 10 Q 30 40, 50 50 Q 70 60, 80 80 Q 90 100, 100 120"
            stroke="#fbbf24"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.5 }}
          />

          {/* Branch 1 */}
          <motion.path
            d="M 50 50 Q 40 60, 30 70"
            stroke="#f59e0b"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 1 }}
          />

          {/* Branch 2 */}
          <motion.path
            d="M 80 80 Q 90 70, 100 60"
            stroke="#f59e0b"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 1.2 }}
          />

          {/* Flowers */}
          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.5 }}
          >
            <circle cx="30" cy="70" r="8" fill="#fbbf24" opacity="0.8" />
            <circle cx="26" cy="66" r="4" fill="#fde047" />
            <circle cx="34" cy="66" r="4" fill="#fde047" />
            <circle cx="26" cy="74" r="4" fill="#fde047" />
            <circle cx="34" cy="74" r="4" fill="#fde047" />
            <circle cx="30" cy="70" r="3" fill="#f59e0b" />
          </motion.g>

          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.7 }}
          >
            <circle cx="100" cy="60" r="7" fill="#fbbf24" opacity="0.8" />
            <circle cx="97" cy="57" r="3.5" fill="#fde047" />
            <circle cx="103" cy="57" r="3.5" fill="#fde047" />
            <circle cx="97" cy="63" r="3.5" fill="#fde047" />
            <circle cx="103" cy="63" r="3.5" fill="#fde047" />
            <circle cx="100" cy="60" r="2.5" fill="#f59e0b" />
          </motion.g>

          {/* Leaves */}
          <motion.ellipse
            cx="45"
            cy="55"
            rx="8"
            ry="4"
            fill="#fbbf24"
            opacity="0.6"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 0.6, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 1.3 }}
            style={{ transform: "rotate(-30deg)", transformOrigin: "45px 55px" }}
          />
          <motion.ellipse
            cx="85"
            cy="75"
            rx="8"
            ry="4"
            fill="#fbbf24"
            opacity="0.6"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 0.6, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 1.4 }}
            style={{ transform: "rotate(30deg)", transformOrigin: "85px 75px" }}
          />
        </svg>
      </motion.div>

      {/* Top Right Ornament */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.4 }}
        className="absolute -top-8 -right-8 w-32 h-32 md:w-48 md:h-48 pointer-events-none"
        style={{ willChange: "transform", transform: "translateZ(0)" }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full" style={{ transform: "scaleX(-1)" }}>
          <motion.path
            d="M 10 10 Q 30 40, 50 50 Q 70 60, 80 80 Q 90 100, 100 120"
            stroke="#fbbf24"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.6 }}
          />
          <motion.path
            d="M 50 50 Q 40 60, 30 70"
            stroke="#f59e0b"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 1.1 }}
          />
          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.6 }}
          >
            <circle cx="30" cy="70" r="8" fill="#fbbf24" opacity="0.8" />
            <circle cx="26" cy="66" r="4" fill="#fde047" />
            <circle cx="34" cy="66" r="4" fill="#fde047" />
            <circle cx="26" cy="74" r="4" fill="#fde047" />
            <circle cx="34" cy="74" r="4" fill="#fde047" />
            <circle cx="30" cy="70" r="3" fill="#f59e0b" />
          </motion.g>
        </svg>
      </motion.div>

      {/* Bottom Left Ornament */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute -bottom-8 -left-8 w-32 h-32 md:w-48 md:h-48 pointer-events-none"
        style={{ willChange: "transform", transform: "translateZ(0)" }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full" style={{ transform: "scaleY(-1)" }}>
          <motion.path
            d="M 10 10 Q 30 40, 50 50 Q 70 60, 80 80"
            stroke="#fbbf24"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.7 }}
          />
          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.7 }}
          >
            <circle cx="30" cy="70" r="9" fill="#fbbf24" opacity="0.8" />
            <circle cx="26" cy="66" r="4.5" fill="#fde047" />
            <circle cx="34" cy="66" r="4.5" fill="#fde047" />
            <circle cx="30" cy="70" r="3.5" fill="#f59e0b" />
          </motion.g>
        </svg>
      </motion.div>

      {/* Bottom Right Ornament */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.6 }}
        className="absolute -bottom-8 -right-8 w-32 h-32 md:w-48 md:h-48 pointer-events-none"
        style={{ willChange: "transform", transform: "translateZ(0)" }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full" style={{ transform: "scale(-1, -1)" }}>
          <motion.path
            d="M 10 10 Q 30 40, 50 50 Q 70 60, 80 80"
            stroke="#fbbf24"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.8 }}
          />
          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.8 }}
          >
            <circle cx="30" cy="70" r="9" fill="#fbbf24" opacity="0.8" />
            <circle cx="26" cy="66" r="4.5" fill="#fde047" />
            <circle cx="34" cy="66" r="4.5" fill="#fde047" />
            <circle cx="30" cy="70" r="3.5" fill="#f59e0b" />
          </motion.g>
        </svg>
      </motion.div>
    </>
  )
}

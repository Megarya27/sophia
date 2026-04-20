'use client'

import React from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import Image from 'next/image'

interface SophiaCircleProps {
  onClick: () => void
}

export function SophiaCircle({ onClick }: SophiaCircleProps) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 30, stiffness: 200 }
  const glintX = useSpring(useTransform(mouseX, [-64, 64], [-12, 12]), springConfig)
  const glintY = useSpring(useTransform(mouseY, [-64, 64], [-12, 12]), springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left - rect.width / 2)
    mouseY.set(e.clientY - rect.top - rect.height / 2)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <div className="flex flex-col items-center justify-center mb-8">
      <motion.div
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          scale: [1, 1.02, 1],
        }}
        transition={{
          scale: { repeat: Infinity, duration: 4, ease: "easeInOut" }
        }}
        aria-label="Sophia AI Core — click to open conversation history"
        className="w-24 h-24 lg:w-32 lg:h-32 rounded-full flex items-center justify-center cursor-pointer relative overflow-hidden group shadow-[0_15px_40px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.2)] bg-white transition-shadow"
      >
        {/* Core Branding - Iridescent Orb Asset */}
        <div className="absolute inset-0 select-none pointer-events-none">
          <Image
            src="/Innersystems_sohiamark_transparent.png"
            alt="Sophia Orb"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Dynamic Glint Effect */}
        <motion.div
          style={{ x: glintX, y: glintY }}
          className="absolute inset-[-30%] bg-gradient-to-br from-white/40 via-transparent to-transparent blur-2xl pointer-events-none z-10"
        />

        {/* Surface Highlight */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,white_0%,transparent_60%)] opacity-40 z-10 pointer-events-none" />

        {/* Branding Logo */}
        <div className="relative z-20 w-[70%] h-[30%] select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.05)]">
          <Image
            src="/Innersystems_sophia_white_transparent.png"
            alt="sophia"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Outer Halo */}
        <motion.div
          animate={{
            opacity: [0.05, 0.12, 0.05],
            scale: [1, 1.15, 1]
          }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="absolute inset-[-6px] rounded-full border border-white/30 pointer-events-none z-0"
        />
      </motion.div>

      {/* Subtle Focus Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="mt-4 flex flex-col items-center gap-1.5 pointer-events-none"
      >
        <div className="w-1 h-1 rounded-full bg-primary/40 animate-pulse" />
        <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-foreground/30">
          Intelligence Core
        </p>
      </motion.div>
    </div>
  )
}

'use client'

import React from 'react'
import { motion } from 'framer-motion'

export function ObservationSticky() {
  return (
    <motion.div
      initial={{ rotate: -5, opacity: 0, scale: 0.9 }}
      animate={{ rotate: -2, opacity: 1, scale: 1 }}
      whileHover={{ rotate: 0, scale: 1.05 }}
      className="relative w-64 p-6 rounded-sm bg-card shadow-[10px_10px_20px_rgba(0,0,0,0.05)] dark:shadow-none dark:border-t-2 dark:border-primary/50"
    >
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-6 bg-primary/10 rounded-sm opacity-50" />
      
      <div className="space-y-4">
        <p className="font-serif text-lg leading-relaxed text-foreground italic">
          "Oh wow — that changes everything. 😍"
        </p>
        
        <div className="h-[1px] w-full bg-primary/5" />
        
        <p className="font-serif text-sm leading-relaxed text-foreground/80 italic">
          How does it feel to be in those meetings with Speaker 2?
        </p>
      </div>

      <div className="mt-6 flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-[10px] text-primary-foreground font-bold">
          S
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Sophie's Insight</span>
      </div>
    </motion.div>
  )
}

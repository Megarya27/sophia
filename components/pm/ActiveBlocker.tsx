'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2 } from 'lucide-react'

interface BlockerProps {
  description: string
  suggestedAction: string
  isNone?: boolean
}

export function ActiveBlocker({ description, suggestedAction, isNone = false }: BlockerProps) {
  if (isNone) {
    return (
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full p-5 rounded-2xl bg-primary/5 border border-primary/20 flex items-center gap-4"
      >
        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
        <p className="text-sm font-bold text-primary tracking-wide uppercase">No Active Blockers Detected</p>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="w-full relative overflow-hidden rounded-2xl bg-card border border-foreground/5 shadow-sm border-l-4 group hover:border-primary/15 transition-all duration-300"
      style={{ borderLeftColor: '#D4A373' }}
    >
      <div className="p-6 flex gap-4">
        {/* Warning icon */}
        <div className="p-3 rounded-xl shrink-0 mt-0.5" style={{ backgroundColor: 'rgba(212,163,115,0.12)', color: '#D4A373' }}>
          <AlertTriangle size={20} />
        </div>

        <div className="space-y-3 flex-1">
          {/* Label */}
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.15em] mb-1.5 block" style={{ color: '#D4A373' }}>
              Active Blocker
            </span>
            <h4 className="text-base font-semibold text-foreground leading-snug">{description}</h4>
          </div>

          {/* Suggested step */}
          <div className="py-3 px-4 rounded-xl bg-muted/40 border border-foreground/5">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground mb-1.5">
              Suggested Next Step
            </p>
            <p className="text-sm text-foreground/75 leading-relaxed">{suggestedAction}</p>
          </div>
        </div>
      </div>

      {/* Pulsing indicator dot */}
      <motion.div
        animate={{ opacity: [0, 1, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-5 right-5 w-2 h-2 rounded-full"
        style={{ backgroundColor: '#D4A373' }}
      />
    </motion.div>
  )
}

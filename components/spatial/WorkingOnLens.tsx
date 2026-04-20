'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface Practice {
  id: string
  title: string
  description: string
  progress: number
}

const practices: Practice[] = [
  {
    id: '1',
    title: 'Curious Questions Before Deciding',
    description: 'Pause to ask clarifying questions before stating your position.',
    progress: 65
  },
  {
    id: '2',
    title: 'Name the Decision Explicitly',
    description: 'End meetings by stating the decision clearly and who owns next steps.',
    progress: 40
  },
  {
    id: '3',
    title: 'Paint the Bigger Picture',
    description: 'Connect decisions to future outcomes and team growth.',
    progress: 25
  }
]

export function WorkingOnLens() {
  return (
    <div className="flex flex-col gap-3">
      {practices.map((practice, idx) => (
        <motion.div
          key={practice.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.07, type: "spring", stiffness: 300, damping: 25 }}
          whileHover={{ x: 4 }}
          className="group relative w-full p-5 rounded-2xl border border-foreground/5 bg-card hover:border-primary/25 transition-all duration-300 shadow-sm"
        >
          <div className="flex items-center justify-between mb-3">
            {/* Circular progress ring — r=15 */}
            <div className="relative w-9 h-9 shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle
                  cx="18" cy="18" r={15}
                  stroke="currentColor"
                  strokeWidth="2.5"
                  fill="transparent"
                  className="text-foreground/8"
                />
                <motion.circle
                  cx="18" cy="18" r={15}
                  stroke="currentColor"
                  strokeWidth="2.5"
                  fill="transparent"
                  strokeLinecap="round"
                  strokeDasharray={94.25}
                  initial={{ strokeDashoffset: 94.25 }}
                  animate={{ strokeDashoffset: 94.25 - (94.25 * practice.progress) / 100 }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: idx * 0.1 }}
                  className="text-primary"
                />
              </svg>
            </div>

            {/* Progress badge — 12px */}
            <div className="h-6 px-2.5 rounded-full border border-foreground/8 flex items-center bg-muted/40">
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted-foreground">
                {practice.progress}% Complete
              </span>
            </div>
          </div>

          {/* Practice title — 14px bold */}
          <h3 className="text-sm font-bold leading-snug mb-1.5 group-hover:text-primary transition-colors uppercase tracking-tight text-foreground">
            {practice.title}
          </h3>

          {/* Description — 14px Lora italic */}
          <p
            className="text-sm text-muted-foreground leading-relaxed line-clamp-2 italic"
            style={{ fontFamily: 'var(--font-lora), var(--font-crimson-pro), serif' }}
          >
            "{practice.description}"
          </p>
        </motion.div>
      ))}
    </div>
  )
}

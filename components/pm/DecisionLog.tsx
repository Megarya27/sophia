'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, User, Clock, Calendar } from 'lucide-react'

export interface DecisionEntry {
  id: string
  text: string
  owner: string
  time: string
}

interface DecisionLogProps {
  decisions: DecisionEntry[]
}

export function DecisionLog({ decisions }: DecisionLogProps) {
  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {decisions.map((decision) => (
          <motion.div
            key={decision.id}
            layout
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="group p-4 rounded-2xl bg-muted/30 border border-foreground/5 hover:border-primary/20 transition-all shadow-sm"
          >
            <div className="flex gap-3">
              <div className="mt-0.5 text-primary shrink-0">
                <CheckCircle2 size={16} />
              </div>
              <div className="flex-1 space-y-2.5">
                {/* Decision text — 16px body */}
                <p className="text-base leading-relaxed text-foreground font-medium">
                  {decision.text}
                </p>

                {/* Metadata row — 12px */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">
                      <User size={11} className="opacity-70 shrink-0" />
                      {decision.owner}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">
                      <Clock size={11} className="opacity-70 shrink-0" />
                      {decision.time}
                    </div>
                  </div>

                  <button
                    className="p-1.5 rounded-lg hover:bg-primary/10 text-foreground/40 hover:text-primary transition-all opacity-40 group-hover:opacity-100"
                    title="Add to calendar"
                  >
                    <Calendar size={13} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {decisions.length === 0 && (
        <div className="py-10 flex flex-col items-center justify-center opacity-25 italic">
          <CheckCircle2 size={28} className="mb-3" />
          <p className="text-xs font-bold uppercase tracking-[0.15em]">No decisions logged yet</p>
        </div>
      )}
    </div>
  )
}

'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Clock, AlertTriangle, CheckSquare, ChevronRight, X, ArrowRight } from 'lucide-react'

interface BriefItem {
  type: 'meeting' | 'decision' | 'alert' | 'action'
  text: string
  time?: string
  cta?: string
}

interface DailyBriefProps {
  onCTAClick?: (cta: string) => void
}

export function DailyBrief({ onCTAClick }: DailyBriefProps) {
  const [isDismissed, setIsDismissed] = useState(false)
  const [isExpanded, setIsExpanded] = useState(true)

  const items: BriefItem[] = [
    { type: 'meeting',  text: 'Sprint Planning starts in 47 min',                  time: '10:00 AM', cta: 'Prep me for Sprint Planning' },
    { type: 'decision', text: '3 decisions from yesterday still unresolved',                          cta: 'Review pending decisions'      },
    { type: 'alert',    text: "Mikey hasn't responded in 18h — blocker escalation risk",             cta: 'Check in with Mikey'           },
    { type: 'action',   text: '2 actions are overdue and unassigned'                                                                       },
  ]

  const sophiaNudge =
    "Before each meeting today, name the single most important decision you need to make. Clarity of intent is the difference between a productive conversation and another deferral."

  if (isDismissed) return null

  const iconMap = {
    meeting:  { icon: Clock,        color: '#4A7C59' },
    decision: { icon: CheckSquare,  color: '#6B9FBF' },
    alert:    { icon: AlertTriangle,color: '#D4A373' },
    action:   { icon: CheckSquare,  color: '#8A9A8C' },
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="w-full rounded-2xl bg-card border border-foreground/5 shadow-sm overflow-hidden mb-6"
      style={{ boxShadow: '0 0 0 1px rgba(74,124,89,0.07), 0 4px 24px rgba(74,124,89,0.05)' }}
    >
      {/* Header — div to avoid nested-button HTML violation */}
      <div
        role="button"
        tabIndex={0}
        aria-expanded={isExpanded}
        onClick={() => setIsExpanded(v => !v)}
        onKeyDown={e => e.key === 'Enter' && setIsExpanded(v => !v)}
        className="w-full flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-foreground/[0.015] transition-colors select-none"
      >
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
          </div>
          <span className="text-sm font-bold text-foreground">Good morning. Here's what matters today.</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <motion.div animate={{ rotate: isExpanded ? 90 : 0 }} className="text-muted-foreground/60">
            <ChevronRight size={15} />
          </motion.div>
          {/* Stop propagation so dismiss doesn't toggle expand */}
          <button
            onClick={e => { e.stopPropagation(); setIsDismissed(true) }}
            className="p-1 rounded-full hover:bg-foreground/8 text-muted-foreground/50 hover:text-muted-foreground transition-colors"
            aria-label="Dismiss daily brief"
          >
            <X size={13} />
          </button>
        </div>
      </div>

      {/* Body */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 border-t border-foreground/5 pt-4 space-y-4">
              {/* Priority items */}
              <div className="space-y-2">
                {items.map((item, i) => {
                  const { icon: Icon, color } = iconMap[item.type]
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06, type: 'spring', stiffness: 300, damping: 25 }}
                      className="flex items-start gap-3 group"
                    >
                      <div className="mt-0.5 shrink-0">
                        <Icon size={13} style={{ color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-sm text-foreground/80 leading-relaxed">{item.text}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {item.time && (
                          <span className="text-xs font-bold text-muted-foreground">{item.time}</span>
                        )}
                        {item.cta && onCTAClick && (
                          <button
                            onClick={() => onCTAClick(item.cta!)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary"
                            aria-label={`Action: ${item.cta}`}
                          >
                            <ArrowRight size={12} />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              {/* Sophia coaching nudge */}
              <div className="pt-3 border-t border-foreground/5">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles size={10} className="text-primary" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary">Sophia's Nudge for Today</span>
                </div>
                <p
                  className="text-sm italic text-foreground/60 leading-relaxed"
                  style={{ fontFamily: 'var(--font-lora), var(--font-crimson-pro), serif' }}
                >
                  "{sophiaNudge}"
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

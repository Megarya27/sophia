'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, AlertCircle, Info, CheckCircle2, Clock } from 'lucide-react'

export interface BlockerItem {
  id: string
  description: string
  suggestedAction: string
  severity: 'critical' | 'high' | 'medium'
  owner: string
  ageHours: number
}

interface BlockerStackProps {
  blockers: BlockerItem[]
  onResolve: (id: string) => void
}

const SEV = {
  critical: { label: 'Critical', color: '#C0524A', bg: 'rgba(192,82,74,0.1)', borderColor: '#C0524A', icon: AlertCircle },
  high:     { label: 'High',     color: '#D4A373', bg: 'rgba(212,163,115,0.1)', borderColor: '#D4A373', icon: AlertTriangle },
  medium:   { label: 'Medium',   color: '#6B9FBF', bg: 'rgba(107,159,191,0.1)', borderColor: '#6B9FBF', icon: Info },
}

function ageColor(h: number) { return h > 48 ? '#C0524A' : h > 24 ? '#D4A373' : '#6B7F71' }
function ageLabel(h: number) { return h >= 24 ? `${Math.floor(h / 24)}d open` : `${h}h open` }

export function BlockerStack({ blockers, onResolve }: BlockerStackProps) {
  const [expandedId, setExpandedId] = useState<string | null>(blockers[0]?.id ?? null)

  if (blockers.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full p-5 rounded-2xl bg-primary/5 border border-primary/20 flex items-center gap-4"
      >
        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
        <div>
          <p className="text-sm font-bold text-primary">All Clear</p>
          <p className="text-xs text-muted-foreground mt-0.5">No active blockers — team is unblocked</p>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="w-full space-y-2.5">
      {/* Stack header */}
      <div className="flex items-center gap-2 mb-1">
        <AlertTriangle size={12} style={{ color: '#D4A373' }} />
        <span className="text-sm font-bold uppercase tracking-[0.05em] text-muted-foreground">Active Blockers</span>
        <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(212,163,115,0.15)', color: '#D4A373' }}>
          {blockers.length}
        </span>
      </div>

      <AnimatePresence mode="popLayout">
        {blockers.map((b) => {
          const cfg = SEV[b.severity]
          const SevIcon = cfg.icon
          const isExpanded = expandedId === b.id

          return (
            <motion.div
              key={b.id}
              layout
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              className="w-full rounded-2xl bg-card border border-foreground/5 overflow-hidden shadow-sm"
              style={{ borderLeftWidth: 3, borderLeftColor: cfg.borderColor }}
            >
              {/* Row — always visible */}
              <button
                onClick={() => setExpandedId(isExpanded ? null : b.id)}
                className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-foreground/[0.02] transition-colors"
              >
                <div className="p-1.5 rounded-lg shrink-0" style={{ backgroundColor: cfg.bg }}>
                  <SevIcon size={13} style={{ color: cfg.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{b.description}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0 ml-2">
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded uppercase" style={{ color: cfg.color, backgroundColor: cfg.bg }}>
                    {cfg.label}
                  </span>
                  <div className="flex items-center gap-1" style={{ color: ageColor(b.ageHours) }}>
                    <Clock size={9} />
                    <span className="text-[9px] font-bold">{ageLabel(b.ageHours)}</span>
                  </div>
                </div>
              </button>

              {/* Expanded body */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 pt-3 border-t border-foreground/5 space-y-3">
                      {/* Suggested action */}
                      <div className="p-3 rounded-xl bg-muted/40 border border-foreground/5">
                        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground mb-1.5">
                          Suggested Next Step
                        </p>
                        <p className="text-sm text-foreground/75 leading-relaxed">{b.suggestedAction}</p>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold text-muted-foreground">
                            {b.owner.charAt(0).toUpperCase()}
                          </div>
                          <span className="text-xs text-muted-foreground">{b.owner}</span>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => onResolve(b.id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all bg-primary/10 text-primary hover:bg-primary hover:text-white"
                        >
                          <CheckCircle2 size={11} />
                          Resolve
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}

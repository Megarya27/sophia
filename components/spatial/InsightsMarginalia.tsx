'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Info, X } from 'lucide-react'

interface Insight {
  id: string
  text: string
  top: string
  left: string
}

const marginaliaInsights: Insight[] = [
  {
    id: 'm1',
    text: "You're the technical anchor in these rooms.",
    top: '20%',
    left: '2%'
  },
  {
    id: 'm2',
    text: "Meeting momentum peaks when you ask clarifying questions.",
    top: '60%',
    left: '5%'
  },
  {
    id: 'm3',
    text: "Energy levels drop after the 45-minute mark.",
    top: '80%',
    left: '2%'
  }
]

export function InsightsMarginalia() {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selectedInsight = marginaliaInsights.find(i => i.id === selectedId)

  return (
    <>
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {marginaliaInsights.map((insight) => (
          <motion.button
            key={insight.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.2 }}
            onClick={() => setSelectedId(insight.id)}
            className="absolute pointer-events-auto w-3 h-3 rounded-full bg-primary/40 border border-primary/60 cursor-pointer shadow-[0_0_10px_rgba(var(--primary),0.3)] hover:bg-primary transition-colors"
            style={{ top: insight.top, left: insight.left }}
          >
            <span className="sr-only">Marginal Insight</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && (
          <>
            {/* Backdrop for closing */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="fixed inset-0 bg-background/20 backdrop-blur-[2px] z-40"
            />
            
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 20, stiffness: 100 }}
              className="fixed left-0 top-0 h-full w-80 bg-card border-r border-primary/10 shadow-3xl z-50 p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Info className="w-4 h-4 text-primary" />
                  </div>
                  <h2 className="text-[10px] font-bold uppercase tracking-widest opacity-40">Marginal Insight</h2>
                </div>
                <button 
                  onClick={() => setSelectedId(null)}
                  className="p-2 hover:bg-secondary rounded-full transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1">
                <p className="font-serif text-xl leading-relaxed text-foreground italic mb-6">
                  "{selectedInsight?.text}"
                </p>
                <div className="h-[2px] w-12 bg-primary mb-6" />
                <p className="text-xs text-foreground/50 leading-relaxed font-sans">
                  This observation is derived from meeting patterns over the last 14 days. It suggests a strong leadership leverage point during technical deep-dives.
                </p>
              </div>

              <div className="pt-8 border-t border-primary/5">
                <button className="w-full py-3 bg-primary text-primary-foreground text-xs font-bold rounded-lg hover:opacity-90 transition-opacity">
                  Acknowledge & Record
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

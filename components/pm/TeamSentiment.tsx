'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Cloud, AlertCircle, ChevronDown } from 'lucide-react'

type SentimentState = 'positive' | 'neutral' | 'stressed'

interface TeamSentimentProps {
  initialSentiment?: SentimentState
  alignment?: number
}

export function TeamSentiment({ initialSentiment = 'positive', alignment = 82 }: TeamSentimentProps) {
  const [isOpen, setIsOpen] = useState(false)

  const config = {
    positive: { icon: Sun, color: 'text-primary', label: 'Positive' },
    neutral: { icon: Cloud, color: 'text-secondary', label: 'Neutral' },
    stressed: { icon: AlertCircle, color: 'text-[#D4A373]', label: 'Stressed' }
  }

  const { icon: Icon, color, label } = config[initialSentiment]

  // Mock sparkline data
  const sparklineData = [65, 70, 68, 75, 82, 80, 85]

  return (
    <div className="w-full">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 rounded-2xl bg-card border border-foreground/5 hover:border-primary/20 transition-all text-left shadow-sm group"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Sentiment icon with animated key-based crossfade */}
            <div className={`p-3 rounded-full bg-background ${color} group-hover:scale-110 transition-transform relative overflow-hidden`}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={initialSentiment}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >
                  <Icon size={20} />
                </motion.div>
              </AnimatePresence>
            </div>

            <div>
              <p className="text-sm font-bold uppercase tracking-[0.05em] text-muted-foreground mb-0.5">Team Pulse</p>
              <h4 className="text-base font-bold text-foreground">
                {label} – {alignment}% alignment
              </h4>
            </div>
          </div>

          <motion.div animate={{ rotate: isOpen ? 180 : 0 }} className="text-foreground/50">
            <ChevronDown size={16} />
          </motion.div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="overflow-hidden mt-5"
            >
              <div className="pt-4 border-t border-foreground/5">
                {/* Staggered sparkline bars */}
                <div className="flex items-end gap-1.5 h-14 px-1">
                  {sparklineData.map((v, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${v}%` }}
                      transition={{ delay: i * 0.05, duration: 0.4, ease: "easeOut" }}
                      className="flex-1 bg-primary/25 rounded-t hover:bg-primary/50 transition-colors cursor-pointer"
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2 px-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">7D Ago</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Today</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  )
}

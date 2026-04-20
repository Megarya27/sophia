'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'

interface FocusScoreProps {
  score: number // 0-100
  decisionRate: number // 0-100
  blockerPenalty: number // 0-100 (100 = no blockers)
  alignment: number // 0-100
  actionRate: number // 0-100
}

export function FocusScore({ score, decisionRate, blockerPenalty, alignment, actionRate }: FocusScoreProps) {
  const [displayScore, setDisplayScore] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => {
      let n = 0
      const inc = score / 40
      const id = setInterval(() => {
        n += inc
        if (n >= score) { setDisplayScore(score); clearInterval(id) }
        else setDisplayScore(Math.floor(n))
      }, 20)
      return () => clearInterval(id)
    }, 400)
    return () => clearTimeout(t)
  }, [score])

  const getLabel = () => {
    if (score >= 70) return { label: 'In the Zone', color: '#4A7C59' }
    if (score >= 40) return { label: 'Finding Focus', color: '#D4A373' }
    return { label: 'High Noise', color: '#C0524A' }
  }
  const { label, color } = getLabel()

  // SVG arc — 270 degree sweep
  const r = 34
  const circ = 2 * Math.PI * r
  const sweep = circ * 0.75

  const factors = [
    { label: 'Decisions', value: decisionRate },
    { label: 'Alignment', value: alignment },
    { label: 'Actions', value: actionRate },
    { label: 'Clarity', value: blockerPenalty },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="w-full flex items-center gap-5 p-4 rounded-2xl bg-card border border-foreground/5 shadow-sm"
    >
      {/* Circular gauge */}
      <div className="relative flex-none w-[76px] h-[76px] flex items-center justify-center">
        <svg width="76" height="76" viewBox="0 0 76 76" className="absolute inset-0">
          {/* Track */}
          <circle
            cx="38" cy="38" r={r}
            fill="none" stroke="currentColor" className="text-foreground/6"
            strokeWidth="5" strokeLinecap="round"
            strokeDasharray={`${sweep} ${circ - sweep}`}
            transform="rotate(135 38 38)"
          />
          {/* Progress */}
          <motion.circle
            cx="38" cy="38" r={r}
            fill="none" stroke={color}
            strokeWidth="5" strokeLinecap="round"
            strokeDasharray={`${sweep} ${circ - sweep}`}
            transform="rotate(135 38 38)"
            initial={{ strokeDashoffset: sweep }}
            animate={{ strokeDashoffset: sweep - (score / 100) * sweep }}
            transition={{ duration: 1.4, ease: 'easeOut', delay: 0.4 }}
            style={{ filter: `drop-shadow(0 0 4px ${color}60)` }}
          />
        </svg>
        <div className="relative z-10 text-center">
          <div className="text-xl font-bold leading-none" style={{ color }}>{displayScore}</div>
          <div className="text-[8px] font-bold uppercase tracking-wider text-muted-foreground mt-0.5">/ 100</div>
        </div>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-2.5">
          <span className="text-sm font-bold text-foreground">Clarity Index</span>
          <span
            className="text-[10px] font-bold px-2 py-0.5 rounded-full border"
            style={{ color, borderColor: color + '40', backgroundColor: color + '18' }}
          >
            {label}
          </span>
          <TrendingUp size={12} className="ml-auto" style={{ color }} />
        </div>

        {/* Factor pills */}
        <div className="flex gap-3">
          {factors.map((f) => (
            <div key={f.label} className="flex flex-col items-center">
              {/* Mini bar */}
              <div className="w-10 h-1 rounded-full bg-foreground/8 mb-1 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${f.value}%` }}
                  transition={{ duration: 1, ease: 'easeOut', delay: 0.6 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: color }}
                />
              </div>
              <div className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">{f.label}</div>
              <div className="text-[10px] font-bold text-foreground">{f.value}%</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Zap, Target, Clock } from 'lucide-react'

interface TeamMomentumProps {
  decisionsThisWeek?: number
  actionsCompleted?: number
  actionsTotal?: number
  avgBlockerDays?: number
  sparklineData?: number[]
}

export function TeamMomentum({
  decisionsThisWeek = 7,
  actionsCompleted = 4,
  actionsTotal = 11,
  avgBlockerDays = 2.3,
  sparklineData = [55, 62, 58, 71, 68, 75, 82],
}: TeamMomentumProps) {
  const actionRate = Math.round((actionsCompleted / actionsTotal) * 100)
  const isTrendUp = sparklineData[sparklineData.length - 1] > sparklineData[0]

  const stats = [
    {
      icon: Zap,
      label: 'Decisions',
      value: `${decisionsThisWeek}`,
      sub: 'this week',
      good: true,
    },
    {
      icon: Target,
      label: 'Actions',
      value: `${actionsCompleted}/${actionsTotal}`,
      sub: `${actionRate}% done`,
      good: actionRate >= 50,
    },
    {
      icon: Clock,
      label: 'Resolution',
      value: `${avgBlockerDays}d`,
      sub: 'avg blocker',
      good: avgBlockerDays <= 3,
    },
  ]

  return (
    <div className="space-y-4">
      {/* Stat chips */}
      <div className="grid grid-cols-3 gap-2">
        {stats.map((s, i) => {
          const Icon = s.icon
          const color = s.good ? '#4A7C59' : '#D4A373'
          const TrendIcon = s.good ? TrendingUp : TrendingDown
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, type: 'spring', stiffness: 300, damping: 25 }}
              className="p-3 rounded-xl bg-muted/30 border border-foreground/5 flex flex-col items-center text-center gap-1"
            >
              <Icon size={12} style={{ color }} />
              <div className="text-base font-bold text-foreground leading-none">{s.value}</div>
              <div className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">{s.sub}</div>
              <TrendIcon size={9} style={{ color }} />
            </motion.div>
          )
        })}
      </div>

      {/* 7-day focus sparkline */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">7-Day Focus Trend</span>
          <div className="flex items-center gap-1" style={{ color: isTrendUp ? '#4A7C59' : '#C0524A' }}>
            {isTrendUp ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
            <span className="text-[10px] font-bold">{isTrendUp ? 'Improving' : 'Declining'}</span>
          </div>
        </div>
        <div className="flex items-end gap-1 h-10">
          {sparklineData.map((v, i) => {
            const isLast = i === sparklineData.length - 1
            return (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${v}%` }}
                transition={{ delay: i * 0.04, duration: 0.4, ease: 'easeOut' }}
                className="flex-1 rounded-t"
                style={{ backgroundColor: isLast ? '#4A7C59' : 'rgba(74,124,89,0.22)' }}
                title={`Day ${i + 1}: ${v}%`}
              />
            )
          })}
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">7d ago</span>
          <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Today</span>
        </div>
      </div>
    </div>
  )
}

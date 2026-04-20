'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Radio, DollarSign, MessageSquare, X, Users } from 'lucide-react'

interface LiveMeetingBannerProps {
  meetingName: string
  startTime: Date
  attendeeCount?: number
  costPerMinute?: number
  onEndDebrief: () => void
  onDismiss: () => void
}

export function LiveMeetingBanner({
  meetingName,
  startTime,
  attendeeCount = 4,
  costPerMinute = 12,
  onEndDebrief,
  onDismiss,
}: LiveMeetingBannerProps) {
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTime.getTime()) / 1000))
    }, 1000)
    return () => clearInterval(id)
  }, [startTime])

  const mins = Math.floor(elapsed / 60)
  const secs = elapsed % 60
  const cost = (mins * costPerMinute).toFixed(0)
  const duration = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`

  return (
    <motion.div
      initial={{ y: -48, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -48, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="w-full flex items-center justify-between px-5 py-3 rounded-2xl border mb-6"
      style={{
        backgroundColor: 'rgba(74,124,89,0.08)',
        borderColor: 'rgba(74,124,89,0.25)',
      }}
    >
      {/* Left */}
      <div className="flex items-center gap-4">
        {/* Live pulse dot */}
        <div className="flex items-center gap-1.5">
          <motion.div
            animate={{ opacity: [1, 0.25, 1], scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-2 h-2 rounded-full bg-primary"
          />
          <span className="text-xs font-bold uppercase tracking-wider text-primary">Live</span>
        </div>

        <div className="w-px h-4 bg-foreground/10" />

        <span className="text-sm font-bold text-foreground">{meetingName}</span>

        <div className="w-px h-4 bg-foreground/10" />

        {/* Timer — monospaced */}
        <div className="flex items-center gap-1.5">
          <Radio size={11} className="text-muted-foreground" />
          <span className="text-sm font-bold text-foreground font-mono">{duration}</span>
        </div>

        {/* Cost */}
        <div className="flex items-center gap-1 text-muted-foreground">
          <DollarSign size={11} />
          <span className="text-xs font-medium">${cost}</span>
          <div className="flex items-center gap-1 ml-1 opacity-60">
            <Users size={10} />
            <span className="text-[10px]">{attendeeCount}</span>
          </div>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onEndDebrief}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary/90 transition-colors shadow-md"
          style={{ boxShadow: '0 4px 14px rgba(74,124,89,0.3)' }}
        >
          <MessageSquare size={12} />
          End & Debrief
        </motion.button>
        <button
          onClick={onDismiss}
          className="p-1.5 rounded-full hover:bg-foreground/8 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X size={13} />
        </button>
      </div>
    </motion.div>
  )
}

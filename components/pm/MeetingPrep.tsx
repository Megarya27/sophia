'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, Sparkles } from 'lucide-react'

export interface MeetingPrepData {
  id: string
  title: string
  time: string
  attendees: string[]
  insight: string
}

interface MeetingPrepProps {
  meetings: MeetingPrepData[]
  onPrepClick: (meeting: MeetingPrepData) => void
}

export function MeetingPrep({ meetings, onPrepClick }: MeetingPrepProps) {
  return (
    <div className="w-full">
      {/* Section header — 14px */}
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-bold uppercase tracking-[0.05em] text-muted-foreground">Upcoming Prep</h4>
        <div className="flex gap-1">
          {meetings.map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-foreground/15" />
          ))}
        </div>
      </div>

      {/* Horizontal scroll row */}
      <div className="flex gap-4 overflow-x-auto pb-3 no-scrollbar">
        {meetings.map((meeting, idx) => (
          <motion.button
            key={meeting.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08, type: "spring", stiffness: 300, damping: 25 }}
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onPrepClick(meeting)}
            className="flex-none w-72 p-5 rounded-2xl bg-card border border-foreground/5 shadow-sm text-left hover:border-primary/30 hover:shadow-md transition-all duration-200 group"
          >
            {/* Top row: time badge & attendee avatars */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-primary/8 text-primary">
                <Calendar size={12} />
                <span className="text-xs font-bold uppercase tracking-[0.08em]">{meeting.time}</span>
              </div>

              {/* Attendee avatars — 28px */}
              <div className="flex -space-x-2">
                {meeting.attendees.map((initial, i) => (
                  <div
                    key={i}
                    className="w-7 h-7 rounded-full bg-muted border-2 border-card flex items-center justify-center text-[10px] font-bold text-foreground/60"
                  >
                    {initial}
                  </div>
                ))}
              </div>
            </div>

            {/* Meeting title — 16px */}
            <h5 className="text-base font-bold text-foreground mb-3 group-hover:text-primary transition-colors leading-snug">
              {meeting.title}
            </h5>

            {/* Sophia insight — Lora font at 15px */}
            <div className="pt-3 border-t border-foreground/5 flex gap-2">
              <Sparkles size={12} className="text-primary mt-1 shrink-0" />
              <p className="text-[0.9375rem] italic text-foreground/60 leading-relaxed line-clamp-2"
                 style={{ fontFamily: 'var(--font-lora), var(--font-crimson-pro), serif' }}>
                "{meeting.insight}"
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

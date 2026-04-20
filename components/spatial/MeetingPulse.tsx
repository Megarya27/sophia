'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, MessageSquare, Sparkles, Plus } from 'lucide-react'

interface MeetingNode {
  id: string
  speaker: 'O' | 'M' | 'U' | 'S' | string
  time: string
  transcript: string
  sophiaAnnotation?: string
  isEmotional?: boolean
  isChat?: boolean
}

const mockTimeline: MeetingNode[] = [
  {
    id: '1',
    speaker: 'M',
    time: '4h ago',
    transcript: "We need to ensure everyone is aligned on the new roadmap before the client meeting.",
    sophiaAnnotation: "Goal alignment is actively forming — the team is signalling readiness to commit. Name this alignment explicitly in the next conversation.",
  },
  {
    id: '2',
    speaker: 'O',
    time: '2h ago',
    transcript: "I noticed a shift when Speaker 2 brought up the budget. There was a pause that felt significant.",
    sophiaAnnotation: "Deep resonance detected. That pause signals unspoken concern. Create space for it — ask: 'What would you add, Speaker 2?'",
    isEmotional: true
  },
  {
    id: '3',
    speaker: 'U',
    time: 'Yesterday',
    transcript: "The initial feedback from the design team was positive, but we have some technical hurdles.",
    sophiaAnnotation: "Blocker identification. Separate the sentiment (positive) from the obstacle (technical) to avoid conflation in your next update.",
  }
]

interface MeetingPulseProps {
  customNodes?: MeetingNode[]
  onCaptureDecision?: (text: string) => void
}

export function MeetingPulse({ customNodes = [], onCaptureDecision }: MeetingPulseProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const allNodes = [...customNodes, ...mockTimeline]

  return (
    <div className="relative w-full">
      {/* Vertical timeline line */}
      <div className="absolute left-5 top-0 bottom-0 w-[1px] bg-foreground/5" />

      <div className="space-y-10 pl-14 py-4">
        <AnimatePresence mode="popLayout">
          {allNodes.map((node) => {
            const isActive = selectedId === node.id
            const hasSophiaInsight = node.isChat || !!node.sophiaAnnotation

            return (
              <motion.div
                key={node.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="relative group/node"
              >
                {/* Timeline dot */}
                <div className={`absolute -left-[34px] top-5 w-[14px] h-[14px] rounded-full border-2 bg-background transition-all duration-300 z-10 ${
                  isActive
                    ? 'border-primary outline outline-4 outline-primary/10 scale-125'
                    : 'border-foreground/15 group-hover/node:border-primary/50'
                }`} />

                {/* Speaker badge & timestamp */}
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors shrink-0 ${
                    node.isChat
                      ? 'bg-primary/10 border-primary text-primary'
                      : 'bg-muted border-foreground/8 text-foreground/50'
                  }`}>
                    {node.speaker === 'U' ? 'ME' : node.speaker}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
                    {node.time}
                  </span>
                  {node.isEmotional && (
                    <span className="text-primary animate-pulse">
                      <Play size={11} fill="currentColor" />
                    </span>
                  )}
                </div>

                {/* Card */}
                <motion.div
                  layout
                  onClick={() => setSelectedId(isActive ? null : node.id)}
                  className={`cursor-pointer p-7 rounded-[1.75rem] border transition-all duration-300 relative ${
                    isActive
                      ? 'bg-card border-primary/20 shadow-xl shadow-primary/5 ring-1 ring-primary/8 translate-x-1'
                      : 'bg-card/50 border-foreground/5 hover:border-primary/20 backdrop-blur-sm hover:shadow-md'
                  }`}
                >
                  {/* Capture button — appears on hover */}
                  {hasSophiaInsight && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onCaptureDecision?.(node.sophiaAnnotation || node.transcript)
                      }}
                      className="absolute top-5 right-5 p-2 rounded-xl bg-primary/5 text-primary opacity-0 group-hover/node:opacity-100 hover:bg-primary hover:text-white transition-all scale-90 hover:scale-100 shadow-sm"
                      title="Capture as Decision"
                    >
                      <Plus size={15} />
                    </button>
                  )}

                  <div className="flex flex-col gap-5">
                    {/* Transcript text — Lora serif for Sophia voice, 16px for others */}
                    <p
                      className={`leading-relaxed transition-all ${
                        node.isChat
                          ? 'text-lg italic text-foreground/80'
                          : 'text-base font-medium text-foreground'
                      }`}
                      style={node.isChat ? { fontFamily: 'var(--font-lora), var(--font-crimson-pro), serif' } : undefined}
                    >
                      "{node.transcript}"
                    </p>

                    {/* Sophia annotation — always shown for chat nodes, shown on expand for others */}
                    {hasSophiaInsight && (
                      <div className={`pt-5 border-t border-foreground/5 space-y-3 transition-all ${
                        node.isChat ? 'opacity-100' : isActive ? 'block' : 'hidden'
                      }`}>
                        <div className="flex items-center gap-2.5">
                          <Sparkles className="w-3.5 h-3.5 text-primary" />
                          <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary">
                            Sophia's Wisdom
                          </span>
                        </div>
                        <p
                          className="text-[1.125rem] leading-relaxed text-foreground/80 italic bg-primary/[0.03] p-5 rounded-2xl border border-primary/8"
                          style={{ fontFamily: 'var(--font-lora), var(--font-crimson-pro), serif' }}
                        >
                          {node.sophiaAnnotation}
                        </p>
                      </div>
                    )}

                    {!node.isChat && isActive && !hasSophiaInsight && (
                      <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground/60">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>No specific insights detected</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}

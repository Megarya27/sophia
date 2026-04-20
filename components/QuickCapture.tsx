'use client'

import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X, Scale, Zap, CheckSquare } from 'lucide-react'

interface QuickCaptureProps {
  onDecision: (text: string) => void
  onBlocker: (text: string) => void
  onAction: (text: string) => void
}

type CaptureMode = 'decision' | 'blocker' | 'action' | null

const OPTIONS = [
  { id: 'decision' as const, label: 'Decision', icon: Scale,       color: '#4A7C59', hint: 'e.g. Roadmap finalized — Oliver' },
  { id: 'blocker'  as const, label: 'Blocker',  icon: Zap,         color: '#D4A373', hint: 'e.g. API keys missing for staging' },
  { id: 'action'   as const, label: 'Action',   icon: CheckSquare, color: '#6B9FBF', hint: 'e.g. Share agenda with team' },
]

export function QuickCapture({ onDecision, onBlocker, onAction }: QuickCaptureProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [mode, setMode] = useState<CaptureMode>(null)
  const [value, setValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Focus input when mode set
  useEffect(() => {
    if (mode) setTimeout(() => inputRef.current?.focus(), 80)
  }, [mode])

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) close()
    }
    if (isOpen || mode) document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [isOpen, mode])

  const close = () => { setIsOpen(false); setMode(null); setValue('') }

  const submit = () => {
    if (!value.trim() || !mode) return
    if (mode === 'decision') onDecision(value.trim())
    if (mode === 'blocker')  onBlocker(value.trim())
    if (mode === 'action')   onAction(value.trim())
    close()
  }

  const sel = OPTIONS.find(o => o.id === mode)

  return (
    <div ref={containerRef} className="fixed bottom-8 right-8 z-[200] flex flex-col items-end gap-3">

      {/* Capture form */}
      <AnimatePresence>
        {mode && sel && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 26 }}
            className="w-80 p-4 rounded-2xl bg-card border border-foreground/10 shadow-2xl"
            style={{ backdropFilter: 'blur(20px)' }}
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-7 h-7 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: sel.color + '20' }}>
                <sel.icon size={14} style={{ color: sel.color }} />
              </div>
              <span className="text-sm font-bold text-foreground">Capture {sel.label}</span>
            </div>

            <input
              ref={inputRef}
              value={value}
              onChange={e => setValue(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') submit(); if (e.key === 'Escape') close() }}
              placeholder={sel.hint}
              className="w-full bg-muted/40 border border-foreground/8 rounded-xl px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 mb-3 transition-shadow"
            />

            <div className="flex gap-2 justify-end">
              <button
                onClick={() => { setMode(null); setValue('') }}
                className="text-xs text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-lg hover:bg-foreground/5 transition-colors"
              >
                ← Back
              </button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={submit}
                disabled={!value.trim()}
                className="text-xs font-bold text-white px-4 py-1.5 rounded-lg disabled:opacity-35 transition-all"
                style={{ backgroundColor: sel.color }}
              >
                Capture
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Option pills */}
      <AnimatePresence>
        {isOpen && !mode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-end gap-2"
          >
            {OPTIONS.map((opt, i) => {
              const Icon = opt.icon
              return (
                <motion.button
                  key={opt.id}
                  initial={{ opacity: 0, x: 24, scale: 0.85 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 24, scale: 0.85 }}
                  transition={{ delay: i * 0.055, type: 'spring', stiffness: 420, damping: 26 }}
                  onClick={() => { setMode(opt.id); setIsOpen(false) }}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-card/90 border border-foreground/10 shadow-xl hover:border-foreground/20 transition-all group"
                  style={{ backdropFilter: 'blur(16px)' }}
                >
                  <Icon size={14} style={{ color: opt.color }} />
                  <span className="text-sm font-bold text-foreground">{opt.label}</span>
                </motion.button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => { if (mode) close(); else setIsOpen(!isOpen) }}
        className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center shadow-xl relative z-10"
        style={{ boxShadow: '0 8px 32px rgba(74,124,89,0.40)' }}
        aria-label="Quick capture"
      >
        <motion.div animate={{ rotate: isOpen || mode ? 45 : 0 }} transition={{ type: 'spring', stiffness: 420, damping: 22 }}>
          {isOpen || mode ? <X size={20} /> : <Plus size={22} />}
        </motion.div>
      </motion.button>
    </div>
  )
}

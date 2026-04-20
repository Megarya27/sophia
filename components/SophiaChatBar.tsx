'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Sparkles } from 'lucide-react'

interface SophiaChatBarProps {
  onSendMessage: (message: string) => void
  externalValue?: string
  setExternalValue?: (val: string) => void
}

export function SophiaChatBar({ onSendMessage, externalValue, setExternalValue }: SophiaChatBarProps) {
  const [localValue, setLocalValue] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (externalValue !== undefined) {
      setLocalValue(externalValue)
      // Focus the input when external value is set (chip click)
      if (externalValue.length > 0) {
        inputRef.current?.focus()
      }
    }
  }, [externalValue])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setLocalValue(val)
    if (setExternalValue) setExternalValue(val)
  }

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (localValue.trim()) {
      onSendMessage(localValue.trim())
      setLocalValue('')
      if (setExternalValue) setExternalValue('')
    }
  }

  return (
    <div className="w-full relative">
      <motion.form
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        onSubmit={handleSubmit}
        className="relative group"
      >
        {/* Ambient glow */}
        <div className={`absolute inset-0 blur-xl rounded-full transition-all duration-300 ${
          isFocused ? 'bg-primary/12' : 'bg-primary/5'
        }`} />

        {/* Main pill container */}
        <div className={`relative flex items-center bg-card backdrop-blur-2xl border rounded-full px-3 shadow-xl transition-all duration-300 ${
          isFocused
            ? 'border-primary/50 ring-2 ring-primary/20 shadow-[0_0_0_4px_rgba(74,124,89,0.08)]'
            : 'border-foreground/8 hover:border-foreground/15'
        }`}
          style={{ minHeight: '56px' }}
        >
          {/* Sparkle icon */}
          <div className={`flex items-center justify-center w-10 h-10 rounded-full shrink-0 mr-1 transition-colors ${
            isFocused ? 'bg-primary/10 text-primary' : 'bg-muted/60 text-muted-foreground'
          }`}>
            <Sparkles className="w-4 h-4" />
          </div>

          <input
            ref={inputRef}
            type="text"
            id="sophia-chat-input"
            value={localValue}
            onChange={handleChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="Message Sophia..."
            className="flex-1 bg-transparent border-none focus:outline-none focus:ring-0 text-base font-medium px-4 placeholder:text-foreground/30 text-foreground"
          />

          <AnimatePresence>
            {localValue.trim() && (
              <motion.button
                type="submit"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="p-2.5 rounded-full bg-primary text-white shrink-0 hover:scale-105 active:scale-95 transition-transform"
              >
                <Send className="w-4 h-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.form>
    </div>
  )
}

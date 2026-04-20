'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, ChevronLeft } from 'lucide-react'

interface CollapsibleDrawerProps {
  side: 'left' | 'right'
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
  title: string
}

export function CollapsibleDrawer({ side, isOpen, onToggle, children, title }: CollapsibleDrawerProps) {
  const isLeft = side === 'left'

  return (
    <>
      {/* Grab Handle */}
      <div
        className={`fixed top-1/2 -translate-y-1/2 z-[60] py-8 transition-all duration-300 ${
          isLeft
            ? isOpen ? 'left-[360px]' : 'left-0'
            : isOpen ? 'right-[360px]' : 'right-0'
        }`}
      >
        <button
          onClick={onToggle}
          title={isOpen ? `Close ${title}` : `Open ${title}`}
          aria-label={isOpen ? `Close ${title}` : `Open ${title}`}
          className="w-2 h-16 rounded-full bg-foreground/10 hover:bg-primary transition-all flex items-center justify-center group relative"
        >
          <div className={`absolute top-0 bottom-0 px-4 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity ${isLeft ? 'left-full' : 'right-full'}`}>
            <div className="bg-card border border-foreground/10 shadow-xl rounded-full p-2.5 text-foreground/90 hover:text-primary transition-colors">
              {isLeft
                ? isOpen ? <ChevronLeft size={13} /> : <ChevronRight size={13} />
                : isOpen ? <ChevronRight size={13} /> : <ChevronLeft size={13} />
              }
            </div>
          </div>
        </button>
      </div>

      {/* Drawer Content */}
      <motion.aside
        initial={false}
        animate={{ width: isOpen ? 360 : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={`fixed top-0 bottom-0 z-50 bg-card/60 backdrop-blur-3xl border-foreground/5 flex flex-col overflow-hidden ${
          isLeft ? 'left-0 border-r' : 'right-0 border-l'
        }`}
      >
        <div className="w-[360px] h-full flex flex-col pt-28 px-8 pb-12 overflow-y-auto custom-scrollbar">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-sm font-bold uppercase tracking-[0.05em] text-muted-foreground">{title}</h3>
            <div className="w-8 h-[1px] bg-primary/40" />
          </div>
          {children}
        </div>
      </motion.aside>
    </>
  )
}

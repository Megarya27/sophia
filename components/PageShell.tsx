'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { useTheme } from 'next-themes'
import { Moon, Sun, RotateCcw } from 'lucide-react'

interface PageShellProps {
  children: React.ReactNode
}

export function PageShell({ children }: PageShellProps) {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()

  const navItems = [
    { label: 'SOPHIA', href: '/' },
    { label: 'CULTURE HEALTH', href: '/culture-health' },
    { label: 'CALENDAR', href: '/calendar' },
    { label: 'STUDIO', href: '/studio' },
  ]

  return (
    <main className="relative min-h-screen overflow-hidden font-sans bg-background selection:bg-primary/20 transition-colors duration-300">
      {/* Subtle background dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025] dark:opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
      />

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-10 py-7 pointer-events-none">
        {/* Brand */}
        <div className="flex flex-col pointer-events-auto">
          <h1 className="text-sm font-bold tracking-tighter uppercase leading-none text-foreground">Innersystems</h1>
          <span className="text-[8px] uppercase tracking-widest opacity-40 font-bold text-foreground">Cockpit v2.1</span>
        </div>

        {/* Nav + controls */}
        <div className="flex items-center gap-8 pointer-events-auto">
          <nav className="flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs font-bold tracking-widest transition-all relative group ${
                    isActive ? 'text-primary' : 'text-foreground/35 hover:text-foreground'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 w-full h-[1px] bg-primary"
                    />
                  )}
                  {!isActive && (
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-foreground transition-all group-hover:w-full" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Theme toggle */}
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-1.5 rounded-lg hover:bg-foreground/5 transition-colors opacity-40 hover:opacity-100"
            aria-label="Toggle theme"
          >
            {theme === 'dark'
              ? <Sun className="w-3.5 h-3.5 text-foreground" />
              : <Moon className="w-3.5 h-3.5 text-foreground" />
            }
          </button>
        </div>
      </div>

      {/* Reset Layout button */}
      <div className="absolute bottom-8 left-8 z-50">
        <button
          onClick={() => window.dispatchEvent(new CustomEvent('reset-layout'))}
          title="Reset Layout"
          className="p-2 rounded-full bg-card border border-foreground/5 text-foreground/40 hover:text-primary transition-all hover:scale-110 active:scale-95 shadow-lg group flex items-center gap-2 overflow-hidden w-9 hover:w-36"
        >
          <RotateCcw className="w-4 h-4 shrink-0" />
          <span className="text-[9px] font-bold uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all">
            Reset Layout
          </span>
        </button>
      </div>

      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </main>
  )
}

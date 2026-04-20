'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface NavItem {
  label: string
  href?: string
  icon?: string
  items?: NavItem[]
}

interface SidebarProps {
  user?: {
    name: string
    avatar?: string
  }
}

export function Sidebar({ user }: SidebarProps) {
  const [expandedSection, setExpandedSection] = useState<string>('THIS WEEK')

  const sections: Record<string, NavItem[]> = {
    'THIS WEEK': [
      { label: 'Meeting priorities shift — leadershi...', href: '/' },
      { label: 'Goal realignment and priority shift', href: '/' },
      { label: 'Meeting debrief — technical owner...', href: '/' },
    ],
    'OLDER': [
      { label: 'Goal realignment and priority shift', href: '/' },
      { label: 'Meeting debrief — technical owner...', href: '/' },
      { label: 'New conversation', href: '/' },
    ],
  }

  return (
    <div className="w-60 bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col h-screen">
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <Link href="/" className="block">
          <div className="text-xl font-bold tracking-tight">Innersystems</div>
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        <div className="px-3 mb-6">
          <div className="text-xs font-semibold text-sidebar-foreground/60 mb-3">NAVIGATION</div>
          <div className="space-y-1">
            <Link
              href="/"
              className="block px-3 py-2 rounded text-sm hover:bg-sidebar-accent/10 transition-colors"
            >
              SOPHIA
            </Link>
            <div className="px-3 py-2 text-sm text-sidebar-foreground/60">Culture Health</div>
            <div className="px-3 py-2 text-sm text-sidebar-foreground/60">Calendar</div>
            <div className="px-3 py-2 text-sm text-sidebar-foreground/60">Studio</div>
          </div>
        </div>

        {/* History Sections */}
        {Object.entries(sections).map(([section, items]) => (
          <div key={section} className="px-3 mb-4">
            <button
              onClick={() =>
                setExpandedSection(expandedSection === section ? '' : section)
              }
              className="flex items-center justify-between w-full text-xs font-semibold text-sidebar-foreground/60 mb-2 hover:text-sidebar-foreground transition-colors"
            >
              {section}
              <ChevronDown
                size={14}
                className={`transition-transform ${expandedSection === section ? 'rotate-180' : ''}`}
              />
            </button>
            {expandedSection === section && (
              <div className="space-y-1">
                {items.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href || '/'}
                    className="block px-2 py-1.5 text-xs rounded text-sidebar-foreground/80 hover:bg-sidebar-accent/20 truncate transition-colors"
                    title={item.label}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Footer - User */}
      {user && (
        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-sidebar-accent/40 flex items-center justify-center text-sm font-medium">
              {user.name.charAt(0)}
            </div>
            <div className="text-sm">{user.name}</div>
          </div>
        </div>
      )}
    </div>
  )
}

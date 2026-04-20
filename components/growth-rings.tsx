'use client'

import React from 'react'

interface GrowthRing {
  label: string
  percentage: number
  color: string
}

interface GrowthRingsProps {
  rings: GrowthRing[]
}

export function GrowthRings({ rings }: GrowthRingsProps) {
  const colorMap: Record<string, string> = {
    'Ownership': 'from-red-500 to-red-400',
    'Inquiry': 'from-cyan-500 to-cyan-400',
    'Challenge': 'from-yellow-500 to-yellow-400',
    'Sharing': 'from-purple-500 to-purple-400',
    'Decision': 'from-pink-500 to-pink-400',
    'Framing': 'from-amber-500 to-amber-400',
    'Future': 'from-blue-500 to-blue-400',
    'Participation': 'from-teal-500 to-teal-400',
    'Overlap': 'from-orange-500 to-orange-400',
    'Regulation': 'from-sky-500 to-sky-400',
  }

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-foreground">GROWTH RINGS</h3>
      <div className="space-y-2">
        {rings.map((ring) => (
          <div key={ring.label} className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: ring.color }} />
            <span className="text-sm text-foreground/70 flex-1">{ring.label}</span>
            <span className="text-sm font-medium text-foreground">{ring.percentage}%</span>
            <div className="w-24 h-1.5 bg-border rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${ring.percentage}%`,
                  backgroundColor: ring.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

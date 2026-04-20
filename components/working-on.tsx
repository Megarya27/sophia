'use client'

import React from 'react'

interface WorkingOnItem {
  number: number
  title: string
  description: string
}

interface WorkingOnProps {
  items: WorkingOnItem[]
}

export function WorkingOn({ items }: WorkingOnProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-foreground">WORKING ON</h3>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.number} className="flex gap-4">
            <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 text-xs font-semibold">
              {item.number}
            </div>
            <div>
              <div className="font-medium text-foreground text-sm">{item.title}</div>
              <div className="text-xs text-foreground/70 mt-0.5">{item.description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

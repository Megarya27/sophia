'use client'

import React from 'react'
import { AlertCircle } from 'lucide-react'

interface CoachingObservationProps {
  title: string
  content: React.ReactNode
  onClose?: () => void
}

export function CoachingObservation({
  title,
  content,
  onClose,
}: CoachingObservationProps) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-border space-y-4">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <AlertCircle className="w-4 h-4 text-green-600" />
          </div>
          <h3 className="font-semibold text-foreground">{title}</h3>
        </div>
      </div>
      <div className="ml-11 text-sm text-foreground/80 leading-relaxed space-y-3">
        {content}
      </div>
    </div>
  )
}

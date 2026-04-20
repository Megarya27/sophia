'use client'

import React from 'react'

interface VoiceProfileProps {
  name?: string
  animating?: boolean
}

export function VoiceProfile({ name = 'sophia', animating = true }: VoiceProfileProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative w-40 h-40 mb-6">
        {/* Animated gradient circle */}
        <div
          className={`absolute inset-0 rounded-full bg-gradient-to-br from-emerald-300 via-teal-200 to-pink-200 ${
            animating ? 'animate-pulse' : ''
          }`}
          style={{
            boxShadow: '0 0 40px rgba(16, 185, 129, 0.1)',
          }}
        />
        {/* Text overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h2 className="text-3xl font-bold text-gray-800">{name}</h2>
        </div>
      </div>
      {animating && (
        <div className="flex gap-1 items-end justify-center">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-1 bg-primary rounded-full"
              style={{
                height: `${12 + i * 4}px`,
                animation: `pulse ${0.6 + i * 0.1}s ease-in-out infinite`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

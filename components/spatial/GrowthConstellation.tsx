'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Dimension {
  label: string
  percentage: number
  tip: string
}

interface GrowthConstellationProps {
  dimensions: Dimension[]
}

export function GrowthConstellation({ dimensions }: GrowthConstellationProps) {
  const [selectedTip, setSelectedTip] = useState<string | null>(null)
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null)

  const center = { x: 160, y: 160 }
  const radius = 105

  const maxPercentage = dimensions.length > 0 ? Math.max(...dimensions.map(d => d.percentage)) : 0

  return (
    <div className="relative w-[320px] h-[320px] flex items-center justify-center">
      <svg width="320" height="320" viewBox="0 0 320 320" className="overflow-visible">
        {/* Background dashed ring */}
        <circle
          cx={center.x}
          cy={center.y}
          r={radius}
          className="stroke-foreground/8 fill-none"
          strokeWidth={1}
          strokeDasharray="5 5"
        />

        {/* Inner ring */}
        <circle
          cx={center.x}
          cy={center.y}
          r={radius * 0.5}
          className="stroke-foreground/4 fill-none"
          strokeWidth={1}
          strokeDasharray="3 5"
        />

        {/* Connection lines & nodes */}
        {dimensions.map((dim, i) => {
          const angle = (i / dimensions.length) * Math.PI * 2 - Math.PI / 2
          const distance = (dim.percentage / 50) * radius + 35
          const x = center.x + Math.cos(angle) * distance
          const y = center.y + Math.sin(angle) * distance
          const isHighest = dim.percentage === maxPercentage
          const isHovered = hoveredLabel === dim.label

          // Label position at a further ring
          const labelDist = radius * 1.38
          const lx = center.x + Math.cos(angle) * labelDist
          const ly = center.y + Math.sin(angle) * labelDist

          return (
            <g
              key={dim.label}
              className="cursor-pointer"
              onClick={() => setSelectedTip(selectedTip === dim.tip ? null : dim.tip)}
              onMouseEnter={() => setHoveredLabel(dim.label)}
              onMouseLeave={() => setHoveredLabel(null)}
            >
              {/* Spoke line */}
              <line
                x1={center.x}
                y1={center.y}
                x2={x}
                y2={y}
                stroke={isHovered || isHighest ? 'rgba(74,124,89,0.3)' : 'rgba(0,0,0,0.06)'}
                strokeWidth={isHighest ? 1.5 : 1}
                className="transition-all"
              />

              {/* Node circle */}
              <motion.circle
                cx={x}
                cy={y}
                initial={{ r: isHighest ? 6 : 3.5 }}
                animate={{
                  r: isHighest ? [6, 8, 6] : isHovered ? 5 : 3.5,
                  opacity: isHighest ? [0.6, 1, 0.6] : isHovered ? 0.9 : 0.5
                }}
                fill="#4A7C59"
                transition={{ duration: 3, repeat: isHighest ? Infinity : 0, ease: "easeInOut" }}
              />

              {/* Percentage label near node */}
              <text
                x={x}
                y={y - 10}
                textAnchor="middle"
                fontSize="9"
                fill={isHovered || isHighest ? '#4A7C59' : 'transparent'}
                fontWeight="bold"
                className="transition-all"
              >
                {dim.percentage}%
              </text>

              {/* Dimension label — 10px, bolder */}
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                fontSize="10"
                fontWeight="600"
                fill={isHovered || isHighest ? '#4A7C59' : 'currentColor'}
                dominantBaseline="middle"
                className="uppercase transition-colors"
                style={{ opacity: isHovered || isHighest ? 1 : 0.35 }}
              >
                {dim.label}
              </text>
            </g>
          )
        })}

        {/* Central hub */}
        <circle cx={center.x} cy={center.y} r={5} fill="rgba(74,124,89,0.25)" />
        <circle cx={center.x} cy={center.y} r={2.5} fill="#4A7C59" />
      </svg>

      {/* Tooltip */}
      <AnimatePresence>
        {selectedTip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="absolute bottom-2 left-1/2 -translate-x-1/2 w-56 p-4 rounded-2xl bg-card border border-primary/20 shadow-xl z-50 pointer-events-none"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-primary">Insight</span>
            </div>
            <p
              className="text-sm leading-relaxed text-foreground/70 italic"
              style={{ fontFamily: 'var(--font-lora), var(--font-crimson-pro), serif' }}
            >
              "{selectedTip}"
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

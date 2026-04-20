'use client'

import { motion, useMotionValue, useTransform } from 'framer-motion'
import React, { useRef, useState, useEffect } from 'react'

interface DraggableZoneProps {
  id: string
  initialPos: { x: number, y: number }
  onDragEnd: (pos: { x: number, y: number }) => void
  children: React.ReactNode
  className?: string
}

export function DraggableZone({ id, initialPos, onDragEnd, children, className }: DraggableZoneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  
  // Snap settings
  const gridSize = 8
  const columns = 12
  
  const handleDragEnd = (event: any, info: any) => {
    const isShiftPressed = event.shiftKey
    
    let newX = initialPos.x + info.offset.x
    let newY = initialPos.y + info.offset.y
    
    if (!isShiftPressed) {
      // Basic 8px grid snapping
      newX = Math.round(newX / gridSize) * gridSize
      newY = Math.round(newY / gridSize) * gridSize
    }
    
    onDragEnd({ x: newX, y: newY })
  }

  return (
    <motion.div
      drag
      dragMomentum={false}
      onDragEnd={handleDragEnd}
      initial={initialPos}
      animate={initialPos}
      className={`absolute cursor-grab active:cursor-grabbing ${className}`}
      style={{
        zIndex: 10
      }}
      whileHover={{ scale: 1.01 }}
      whileDrag={{ scale: 1.02, zIndex: 50 }}
    >
      {children}
    </motion.div>
  )
}

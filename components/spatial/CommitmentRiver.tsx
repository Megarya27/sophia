'use client'

import React, { useState } from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Clock, Flag, CheckCircle2 } from 'lucide-react'
import { WorkingOnLens } from './WorkingOnLens'

interface Commitment {
  id: string
  text: string
  type: 'PROPOSED' | 'COMMITMENT'
  isCompleted?: boolean
  isHighImpact?: boolean
}

const initialCommitments: Commitment[] = [
  {
    id: '1',
    text: 'Upload remaining seven optic meetings',
    type: 'COMMITMENT',
    isHighImpact: true
  },
  {
    id: '2',
    text: 'Follow up on technical hurdles (8, 9, 12)',
    type: 'PROPOSED'
  },
  {
    id: '3',
    text: 'Review budget pause with Speaker 2',
    type: 'COMMITMENT',
    isCompleted: true
  }
]

function SortableItem({ item }: { item: Commitment }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: item.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 'auto',
    opacity: isDragging ? 0.5 : 1
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group relative flex items-center gap-4 p-4 mb-3 rounded-2xl border transition-all duration-500 ${
        item.isCompleted 
          ? 'bg-muted/30 border-foreground/5 opacity-50' 
          : 'bg-card border-foreground/5 hover:border-primary/40 shadow-sm'
      }`}
    >
      <button
        className="cursor-grab active:cursor-grabbing text-foreground/10 hover:text-primary transition-colors"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="w-4 h-4" />
      </button>

      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1.5">
          {item.type === 'PROPOSED' ? (
            <Clock className="w-3 h-3 text-highlight" />
          ) : (
            <Flag className="w-3 h-3 text-primary" />
          )}
          <span className="text-[9px] font-bold uppercase tracking-[0.15em] opacity-40">
            {item.type}
          </span>
          {item.isHighImpact && (
            <span className="text-[10px] ml-1" title="Sophia's High Impact Recommendation">✨</span>
          )}
        </div>
        <p className={`text-xs font-semibold leading-relaxed text-foreground transition-all ${item.isCompleted ? 'line-through opacity-40' : ''}`}>
          {item.text}
        </p>
      </div>

      {item.isCompleted && (
        <CheckCircle2 className="w-4 h-4 text-primary absolute -right-1 -top-1 bg-background rounded-full" />
      )}
    </div>
  )
}

export function CommitmentRiver() {
  const [items, setItems] = useState(initialCommitments)
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event

    if (active.id !== over?.id) {
      setItems((prevItems) => {
        const oldIndex = prevItems.findIndex((item) => item.id === active.id)
        const newIndex = prevItems.findIndex((item) => item.id === over!.id)
        return arrayMove(prevItems, oldIndex, newIndex)
      })
    }
  }

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/40">Intelligence River</h2>
        <div className="h-[1px] flex-1 mx-6 bg-foreground/5" />
      </div>
      
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-16">
        {/* Commitment List */}
        <div>
          {items.length > 0 ? (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext items={items} strategy={verticalListSortingStrategy}>
                {items.map((item) => (
                  <SortableItem key={item.id} item={item} />
                ))}
              </SortableContext>
            </DndContext>
          ) : (
            <p className="text-xs italic text-foreground/20 text-center py-10 font-serif">
              "SOPHIA will suggest commitments as you work together."
            </p>
          )}
        </div>

        {/* Working On Splitter */}
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/40">Active Practices</h2>
            <div className="h-[1px] flex-1 mx-6 bg-foreground/5" />
          </div>
          <WorkingOnLens />
        </div>
      </div>
    </div>
  )
}

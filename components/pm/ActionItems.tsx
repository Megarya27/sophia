'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckSquare, Square, Plus, Clock, User, AlertTriangle, Check } from 'lucide-react'

export interface ActionItem {
  id: string
  text: string
  assignee: string
  dueDate: string
  status: 'pending' | 'in-progress' | 'done'
  isOverdue?: boolean
}

interface ActionItemsProps {
  items: ActionItem[]
  onToggle: (id: string) => void
  onAdd: (item: Omit<ActionItem, 'id'>) => void
}

type FilterTab = 'all' | 'mine' | 'overdue'

export function ActionItems({ items, onToggle, onAdd }: ActionItemsProps) {
  const [filter, setFilter] = useState<FilterTab>('all')
  const [showForm, setShowForm] = useState(false)
  const [newText, setNewText] = useState('')
  const [newAssignee, setNewAssignee] = useState('Me')
  const [newDue, setNewDue] = useState('Today')

  const filtered = items.filter(item => {
    if (filter === 'mine') return item.assignee === 'Me'
    if (filter === 'overdue') return !!item.isOverdue
    return true
  })

  const overdueCount = items.filter(i => i.isOverdue && i.status !== 'done').length
  const doneCount = items.filter(i => i.status === 'done').length

  const handleAdd = () => {
    if (!newText.trim()) return
    onAdd({ text: newText.trim(), assignee: newAssignee, dueDate: newDue, status: 'pending' })
    setNewText('')
    setShowForm(false)
  }

  return (
    <div className="space-y-3">
      {/* Progress + Filter row */}
      <div className="flex items-center justify-between">
        <div className="flex gap-0.5 p-1 rounded-xl bg-muted/40">
          {(['all', 'mine', 'overdue'] as FilterTab[]).map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`relative px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                filter === tab ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab}
              {tab === 'overdue' && overdueCount > 0 && (
                <span className="ml-1 text-[#C0524A] font-black">{overdueCount}</span>
              )}
            </button>
          ))}
        </div>
        <span className="text-[10px] font-bold text-muted-foreground">
          {doneCount}/{items.length} done
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1 w-full rounded-full bg-foreground/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${items.length > 0 ? (doneCount / items.length) * 100 : 0}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="h-full rounded-full bg-primary"
        />
      </div>

      {/* Items */}
      <AnimatePresence mode="popLayout">
        {filtered.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className={`group flex items-start gap-3 p-3 rounded-xl border transition-all ${
              item.status === 'done'
                ? 'bg-muted/15 border-foreground/5 opacity-55'
                : item.isOverdue
                ? 'bg-[rgba(192,82,74,0.05)] border-[rgba(192,82,74,0.2)]'
                : 'bg-card border-foreground/5 hover:border-primary/20'
            }`}
          >
            {/* Status toggle */}
            <button
              onClick={() => onToggle(item.id)}
              className={`mt-0.5 shrink-0 transition-colors ${
                item.status === 'done' ? 'text-primary' : 'text-muted-foreground/40 hover:text-primary'
              }`}
            >
              {item.status === 'done' ? <CheckSquare size={15} /> : <Square size={15} />}
            </button>

            <div className="flex-1 min-w-0">
              <p className={`text-sm leading-snug ${
                item.status === 'done'
                  ? 'line-through text-muted-foreground'
                  : 'font-medium text-foreground'
              }`}>
                {item.text}
              </p>
              <div className="flex items-center gap-3 mt-1">
                <div className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                  <User size={9} />
                  {item.assignee}
                </div>
                <div className={`flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider ${
                  item.isOverdue && item.status !== 'done' ? 'text-[#C0524A]' : 'text-muted-foreground'
                }`}>
                  <Clock size={9} />
                  {item.dueDate}
                  {item.isOverdue && item.status !== 'done' && <AlertTriangle size={8} />}
                </div>
                {item.status === 'in-progress' && (
                  <div className="text-[9px] font-bold uppercase tracking-wider text-[#D4A373]">
                    In Progress
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {filtered.length === 0 && (
        <div className="py-8 flex flex-col items-center gap-2 opacity-25">
          <Check size={22} />
          <p className="text-[10px] font-bold uppercase tracking-widest">
            {filter === 'overdue' ? 'Nothing overdue' : filter === 'mine' ? 'No items assigned to you' : 'All clear'}
          </p>
        </div>
      )}

      {/* Add form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            className="p-3.5 rounded-xl bg-muted/30 border border-foreground/8 space-y-2.5"
          >
            <input
              autoFocus
              value={newText}
              onChange={e => setNewText(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleAdd(); if (e.key === 'Escape') setShowForm(false) }}
              placeholder="Describe the action item..."
              className="w-full bg-transparent text-sm font-medium text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <div className="flex gap-2">
              {['Me', 'Oliver', 'Mikey', 'S2', 'U'].map(a => (
                <button
                  key={a}
                  onClick={() => setNewAssignee(a)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all ${
                    newAssignee === a ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              {['Today', 'Tomorrow', 'This week'].map(d => (
                <button
                  key={d}
                  onClick={() => setNewDue(d)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all ${
                    newDue === d ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
            <div className="flex gap-2 justify-end pt-1">
              <button onClick={() => setShowForm(false)} className="text-[11px] text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-lg hover:bg-foreground/5 transition-colors">
                Cancel
              </button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAdd}
                disabled={!newText.trim()}
                className="text-[11px] font-bold bg-primary text-white px-4 py-1.5 rounded-lg disabled:opacity-40 transition-opacity hover:bg-primary/90"
              >
                Add
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl border border-dashed border-foreground/10 text-muted-foreground hover:text-primary hover:border-primary/30 transition-all text-[11px] font-bold"
        >
          <Plus size={12} />
          Add action item
        </button>
      )}
    </div>
  )
}

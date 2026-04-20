'use client'

import React, { useState } from 'react'
import { Send, Mic } from 'lucide-react'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp?: Date
  tags?: string[]
}

interface ChatInterfaceProps {
  placeholder?: string
  onSubmit?: (message: string) => void
  messages?: ChatMessage[]
}

export function ChatInterface({
  placeholder = 'How can I help you today?',
  onSubmit,
  messages = [],
}: ChatInterfaceProps) {
  const [input, setInput] = useState('')
  const [isRecording, setIsRecording] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim()) {
      onSubmit?.(input)
      setInput('')
    }
  }

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-center">
            <div className="max-w-md">
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                How can I help?
              </h2>
              <p className="text-foreground/60">{placeholder}</p>
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-md rounded-lg p-4 ${
                  msg.role === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-card border border-border'
                }`}
              >
                <p className="text-sm">{msg.content}</p>
                {msg.tags && msg.tags.length > 0 && (
                  <div className="flex gap-1 mt-2 flex-wrap">
                    {msg.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-xs px-2 py-0.5 rounded ${
                          msg.role === 'user'
                            ? 'bg-white/20'
                            : 'bg-secondary text-foreground'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-border p-4 bg-background">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={placeholder}
            className="flex-1 px-4 py-2 rounded-lg bg-card border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
          <button
            type="button"
            onClick={() => setIsRecording(!isRecording)}
            className={`p-2 rounded-lg transition-colors ${
              isRecording
                ? 'bg-red-500 text-white'
                : 'bg-card border border-border text-foreground hover:bg-secondary'
            }`}
            title="Record audio"
          >
            <Mic size={20} />
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors flex items-center gap-2"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  )
}

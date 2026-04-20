'use client'

import React from 'react'

interface Insight {
  id: string
  type: 'PROPOSED' | 'RECENT'
  title: string
  description: string
  icon?: string
}

interface InsightsSidebarProps {
  keyGoal: string
  insights: Insight[]
  growthRings?: Array<{
    label: string
    percentage: number
    color: string
  }>
}

const colorMap: Record<string, string> = {
  'Ownership': '#ef4444',
  'Inquiry': '#06b6d4',
  'Challenge': '#eab308',
  'Sharing': '#a855f7',
  'Decision': '#ec4899',
  'Framing': '#f59e0b',
  'Future': '#3b82f6',
  'Participation': '#14b8a6',
  'Overlap': '#ff6b35',
  'Regulation': '#0ea5e9',
}

export function InsightsSidebar({
  keyGoal,
  insights,
  growthRings = [],
}: InsightsSidebarProps) {
  return (
    <div className="w-80 bg-white border-l border-border p-6 overflow-y-auto space-y-6 h-screen">
      {/* Key Goal */}
      <div>
        <div className="text-xs font-semibold text-foreground/60 uppercase mb-2">
          Key Goal
        </div>
        <h2 className="text-lg font-semibold text-foreground">{keyGoal}</h2>
        <button className="text-xs text-primary mt-2 hover:underline">
          Click to edit
        </button>
      </div>

      {/* Divider */}
      <div className="h-px bg-border" />

      {/* Commitments */}
      <div>
        <button className="text-xs font-semibold text-foreground/60 uppercase mb-3 hover:text-foreground transition-colors flex items-center justify-between w-full">
          Commitments
          <span>⊙</span>
        </button>
        <div className="text-sm text-foreground/70">
          SOPHIA will suggest commitments as you work together.
        </div>
      </div>

      {/* Working On */}
      <div>
        <h3 className="text-xs font-semibold text-foreground/60 uppercase mb-3">
          Working On
        </h3>
        <div className="space-y-3">
          {insights
            .filter((i) => i.type === 'PROPOSED')
            .map((insight, idx) => (
              <div
                key={insight.id}
                className="border border-border rounded-lg p-3 space-y-2"
              >
                <div className="flex items-start gap-2">
                  <div className="text-xs font-semibold text-primary mt-0.5">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-foreground">
                      {insight.title}
                    </h4>
                    <p className="text-xs text-foreground/70 mt-1">
                      {insight.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Insights */}
      {insights.some((i) => i.type === 'RECENT') && (
        <div>
          <h3 className="text-xs font-semibold text-foreground/60 uppercase mb-3">
            Insights
          </h3>
          <div className="text-xs text-foreground/70">
            Insights you approve during coaching will appear here.
          </div>
        </div>
      )}

      {/* Growth Rings Chart */}
      {growthRings.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold text-foreground/60 uppercase mb-3">
            Growth Profile
          </h3>
          <div className="space-y-2">
            {growthRings.map((ring) => (
              <div key={ring.label} className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: ring.color }}
                />
                <span className="text-xs text-foreground/70 flex-1">{ring.label}</span>
                <span className="text-xs font-medium">{ring.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

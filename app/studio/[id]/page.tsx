'use client'

import { Sidebar } from '@/components/sidebar'
import { CoachingObservation } from '@/components/coaching-observation'
import { GrowthRings } from '@/components/growth-rings'
import { WorkingOn } from '@/components/working-on'
import { InsightsSidebar } from '@/components/insights-sidebar'
import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const mockGrowthRings = [
  { label: 'Ownership', percentage: 27, color: '#ef4444' },
  { label: 'Inquiry', percentage: 10, color: '#06b6d4' },
  { label: 'Challenge', percentage: 12, color: '#eab308' },
  { label: 'Sharing', percentage: 15, color: '#a855f7' },
  { label: 'Decision', percentage: 18, color: '#ec4899' },
  { label: 'Framing', percentage: 11, color: '#f59e0b' },
  { label: 'Future', percentage: 36, color: '#3b82f6' },
  { label: 'Participation', percentage: 20, color: '#14b8a6' },
  { label: 'Overlap', percentage: 15, color: '#ff6b35' },
  { label: 'Regulation', percentage: 14, color: '#0ea5e9' },
]

const mockWorkingOn = [
  {
    number: 1,
    title: 'Curious Questions Before Deciding',
    description: 'Pause to ask clarifying questions before stating your position',
  },
  {
    number: 2,
    title: 'Name the Decision Explicitly',
    description: 'End meetings by stating the decision clearly and who owns next steps',
  },
  {
    number: 3,
    title: 'Paint the Bigger Picture',
    description: 'Connect decisions to future outcomes and team growth',
  },
]

const mockInsights = [
  {
    id: '1',
    type: 'PROPOSED' as const,
    title: 'Curious Questions Before Deciding',
    description:
      'Pause to ask clarifying questions before stating your position, creating space for team input.',
  },
  {
    id: '2',
    type: 'PROPOSED' as const,
    title: 'Name the Decision Explicitly',
    description:
      'End meetings by stating the decision clearly and who owns next steps to eliminate ambiguity.',
  },
  {
    id: '3',
    type: 'PROPOSED' as const,
    title: 'Paint the Bigger Picture',
    description:
      'Connect decisions to future outcomes and team growth so people understand the why behind direction.',
  },
]

export default function StudioPage({ params }: { params: { id: string } }) {
  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar
        user={{
          name: 'Oliver',
          avatar: 'OL',
        }}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="border-b border-border bg-background px-6 py-4 flex items-center gap-4">
          <Link href="/" className="text-primary hover:underline flex items-center gap-2">
            <ChevronLeft size={16} />
            Back to Studio
          </Link>
          <div className="flex-1">
            <h1 className="text-sm font-semibold">InnerSystems-week1</h1>
            <p className="text-xs text-foreground/60">Nov 10, 2025 — Analysed</p>
          </div>
          <button className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">
            Re-score
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden flex">
          {/* Main Scrollable Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-3xl mx-auto p-6 space-y-6">
              {/* Analysis Status */}
              <div className="text-sm">
                <span className="inline-block px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                  Analysed
                </span>
                <p className="text-xs text-foreground/60 mt-2">
                  1 speaker weren&apos;t identified — Name them now
                </p>
              </div>

              {/* Coaching Observations */}
              <CoachingObservation
                title="New coaching observation available"
                content={
                  <div className="space-y-3">
                    <p>
                      <strong>Oh wow — that changes everything.</strong> 🎯
                    </p>
                    <p>
                      So when I was analyzing those meetings, I was looking at your experience from
                      the outside. Let me recalibrate.
                    </p>
                    <div>
                      <strong>This means:</strong>
                      <ul className="list-disc list-inside mt-2 space-y-1">
                        <li>
                          In the <strong>Friday 5:30 standup</strong>, you were the one being
                          checked in on (&quot;Is that frustrating you ollie a little bit?&quot;)
                        </li>
                        <li>
                          In <strong>Optik week 2 and 3</strong>, you were likely Speaker 3 — the
                          one driving technical clarity and direction
                        </li>
                        <li>
                          The pattern I flagged about &quot;decisions staying fuzzy&quot; — that was{' '}
                          <em>someone else&apos;s</em> meeting leadership, not yours
                        </li>
                      </ul>
                    </div>
                    <p>
                      <strong>Real question for you:</strong> How does it <em>feel</em> to be in
                      those meetings with Speaker 2 (the person setting product vision but deferring
                      decisions)? Does that land well for you, or does it create friction?
                    </p>
                    <p className="text-foreground/70">
                      Because if you&apos;re the technical anchor in those rooms, you probably have
                      a clear read on whether the product thinking is sound but the <em>commitment</em>{' '}
                      is soft. 🎯
                    </p>
                  </div>
                }
              />

              {/* Growth Rings */}
              <div className="bg-white rounded-lg p-6 border border-border">
                <GrowthRings rings={mockGrowthRings} />
              </div>

              {/* Working On */}
              <div className="bg-white rounded-lg p-6 border border-border">
                <WorkingOn items={mockWorkingOn} />
              </div>

              {/* Action Items */}
              <div className="bg-white rounded-lg p-6 border border-border space-y-4">
                <h3 className="font-semibold text-foreground">NEXT STEPS</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg border border-border text-center">
                    <p className="text-sm font-medium text-foreground">
                      Debrief my last meeting
                    </p>
                  </div>
                  <div className="p-4 rounded-lg border border-border text-center">
                    <p className="text-sm font-medium text-foreground">
                      What should I focus on?
                    </p>
                  </div>
                  <div className="p-4 rounded-lg border border-border text-center">
                    <p className="text-sm font-medium text-foreground">
                      Work on my growth edge
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <InsightsSidebar
            keyGoal="become a better leader"
            insights={mockInsights}
            growthRings={mockGrowthRings}
          />
        </div>
      </div>
    </div>
  )
}

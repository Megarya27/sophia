'use client'

import React, { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Pencil, Check, Flag, Focus, Sparkles, AlertCircle, ChevronRight, Radio } from 'lucide-react'
import { PageShell } from '@/components/PageShell'
import { MeetingPulse } from '@/components/spatial/MeetingPulse'
import { SophiaCircle } from '@/components/SophiaCircle'
import { CollapsibleDrawer } from '@/components/CollapsibleDrawer'
import { SophiaChatBar } from '@/components/SophiaChatBar'
import { GrowthConstellation } from '@/components/spatial/GrowthConstellation'
import { WorkingOnLens } from '@/components/spatial/WorkingOnLens'
import { TeamSentiment } from '@/components/pm/TeamSentiment'
import { DecisionLog, DecisionEntry } from '@/components/pm/DecisionLog'
import { MeetingPrep, MeetingPrepData } from '@/components/pm/MeetingPrep'
import { FocusScore } from '@/components/pm/FocusScore'
import { DailyBrief } from '@/components/pm/DailyBrief'
import { BlockerStack, BlockerItem } from '@/components/pm/BlockerStack'
import { ActionItems, ActionItem } from '@/components/pm/ActionItems'
import { TeamMomentum } from '@/components/pm/TeamMomentum'
import { QuickCapture } from '@/components/QuickCapture'
import { LiveMeetingBanner } from '@/components/LiveMeetingBanner'
import { useLocalStorage } from '@/hooks/use-local-storage'

// ─── Static data ─────────────────────────────────────────────────
const growthDimensions = [
  { label: 'Ownership',    percentage: 27, tip: "Strong ownership profile — others look to you." },
  { label: 'Inquiry',      percentage: 10, tip: "Try asking more questions before stating your view." },
  { label: 'Challenge',    percentage: 12, tip: "Lean into productive conflict — it drives clarity." },
  { label: 'Sharing',      percentage: 15, tip: "Synthesize and share insights more deliberately." },
  { label: 'Decision',     percentage: 18, tip: "Name decisions explicitly when they're made." },
  { label: 'Framing',      percentage: 11, tip: "Contextualize goals before diving into tactics." },
  { label: 'Future',       percentage: 36, tip: "Clear vision detected — keep painting that picture." },
  { label: 'Participation',percentage: 20, tip: "Encourage quieter voices to contribute." },
  { label: 'Overlap',      percentage: 15, tip: "Find and name common ground actively." },
  { label: 'Regulation',   percentage: 14, tip: "Model stability under pressure." },
]

const helperChips = [
  "Debrief my last meeting",
  "What should I focus on?",
  "Work on my growth edge",
  "Prep for Sprint Planning",
]

const historyData = [
  { group: 'TODAY',     items: ["Meeting debrief – ownership and decision velocity"] },
  { group: 'THIS WEEK', items: ["Meeting priorities shift – leadership realignment"] },
  { group: 'OLDER',     items: ["Goal realignment and priority shift", "Meeting debrief – technical owner responsibilities"] },
]

const mockMeetings: MeetingPrepData[] = [
  { id: 'm1', title: 'Sprint Planning',  time: 'Today 10:00',    attendees: ['O', 'M', 'U'],  insight: 'Focus: Unblock technical hurdle #12 for the team.' },
  { id: 'm2', title: 'Design Review',    time: 'Tomorrow 13:00', attendees: ['U', 'S2'],      insight: 'Need final color palette decision for the new roadmap.' },
  { id: 'm3', title: '1:1 with Mikey',  time: 'Tomorrow 15:00', attendees: ['M'],             insight: 'Check in on #12 escalation and morale signals.' },
]

const initialDecisions: DecisionEntry[] = [
  { id: 'd1', text: 'Roadmap finalized – Oliver',                        owner: 'Oliver', time: 'Yesterday' },
  { id: 'd2', text: 'Budget review deferred – Pending Speaker 2',         owner: 'S2',    time: 'Yesterday' },
  { id: 'd3', text: 'Technical hurdle #12 assigned to Mikey',             owner: 'Mikey', time: '2h ago' },
]

const initialBlockers: BlockerItem[] = [
  { id: 'b1', description: 'Technical hurdle #12 unresolved — team is blocked',  suggestedAction: '15-min sync between Mikey and Speaker 2 to unblock asap.',            severity: 'high',   owner: 'Mikey', ageHours: 26 },
  { id: 'b2', description: 'Color palette decision pending for roadmap deck',     suggestedAction: 'Schedule 30-min design review with U for final sign-off.',            severity: 'medium', owner: 'U',     ageHours: 8  },
]

const initialActions: ActionItem[] = [
  { id: 'a1', text: 'Upload remaining seven optic meeting recordings', assignee: 'Me',    dueDate: 'Today',      status: 'in-progress' },
  { id: 'a2', text: 'Follow up on technical hurdles #8, #9, #12',     assignee: 'Mikey', dueDate: 'Today',      status: 'pending', isOverdue: true },
  { id: 'a3', text: 'Review budget pause with Speaker 2',              assignee: 'S2',    dueDate: 'Tomorrow',   status: 'pending' },
  { id: 'a4', text: 'Send Sprint Planning pre-read to team',           assignee: 'Me',    dueDate: 'Today',      status: 'done' },
  { id: 'a5', text: 'Update roadmap slides with final decisions',      assignee: 'U',     dueDate: 'This week',  status: 'pending' },
]

// ─── Focus score computation ──────────────────────────────────────
function computeFocusScore(decisions: DecisionEntry[], blockers: BlockerItem[], actions: ActionItem[], alignment: number) {
  const decisionRate     = Math.min(100, Math.round((decisions.length / 7) * 100))
  const blockerPenalty   = Math.max(0, 100 - blockers.length * 22)
  const actionRate       = actions.length > 0 ? Math.round((actions.filter(a => a.status === 'done').length / actions.length) * 100) : 100
  const score = Math.round(decisionRate * 0.30 + blockerPenalty * 0.25 + alignment * 0.25 + actionRate * 0.20)
  return { score, decisionRate, blockerPenalty, actionRate }
}

// ─── Page ─────────────────────────────────────────────────────────
export default function DashboardPage() {
  const [mounted, setMounted] = useState(false)
  const [goalText, setGoalText]       = useLocalStorage('sophia_primary_goal', 'become a better leader')
  const [isEditingGoal, setIsEditingGoal] = useState(false)
  const [tempGoalText, setTempGoalText]   = useState(goalText)
  const [chatInputValue, setChatInputValue] = useState('')

  // Drawers
  const [isLeftOpen,  setIsLeftOpen]  = useState(false)
  const [isRightOpen, setIsRightOpen] = useState(false)

  // Right panel sections
  const [isDecisionsOpen,  setIsDecisionsOpen]  = useState(true)
  const [isActionsOpen,    setIsActionsOpen]    = useState(true)
  const [isMomentumOpen,   setIsMomentumOpen]   = useState(false)
  const [isCommitmentsOpen,setIsCommitmentsOpen]= useState(false)
  const [isPracticesOpen,  setIsPracticesOpen]  = useState(false)
  const [isGrowthOpen,     setIsGrowthOpen]     = useState(false)

  // Data
  const [decisions, setDecisions]     = useState<DecisionEntry[]>(initialDecisions)
  const [blockers,  setBlockers]      = useState<BlockerItem[]>(initialBlockers)
  const [actions,   setActions]       = useState<ActionItem[]>(initialActions)
  const [feedNodes, setFeedNodes]     = useState<any[]>([])

  // Live meeting
  const [isLiveMeeting,   setIsLiveMeeting]   = useState(false)
  const [meetingStartTime, setMeetingStartTime] = useState<Date | null>(null)
  const [liveMeetingName,  setLiveMeetingName]  = useState('Sprint Planning')

  const alignment = 82 // from TeamSentiment
  const { score, decisionRate, blockerPenalty, actionRate } = computeFocusScore(decisions, blockers, actions, alignment)

  useEffect(() => { setMounted(true) }, [])
  if (!mounted) return null

  // ─── Handlers ───────────────────────────────────────────────────
  const handleSendMessage = (message: string) => {
    const newNode = {
      id: Date.now().toString(),
      speaker: 'U',
      time: 'Just now',
      transcript: message,
      sophiaAnnotation: "I'm analyzing your context and recent stand-ups for patterns. One moment.",
      isChat: true,
    }
    setFeedNodes(prev => [newNode, ...prev])
  }

  const handleCaptureDecision = (text: string) => {
    const entry: DecisionEntry = { id: Date.now().toString(), text, owner: 'Me', time: 'Just now' }
    setDecisions(prev => [entry, ...prev])
    setIsRightOpen(true)
    setIsDecisionsOpen(true)
  }

  const handleNewDecision = (text: string) => {
    handleCaptureDecision(text)
  }

  const handleNewBlocker = (description: string) => {
    const b: BlockerItem = {
      id: Date.now().toString(),
      description,
      suggestedAction: 'Review and assign resolution owner.',
      severity: 'medium',
      owner: 'Me',
      ageHours: 0,
    }
    setBlockers(prev => [b, ...prev])
  }

  const handleNewAction = (text: string) => {
    const a: ActionItem = { id: Date.now().toString(), text, assignee: 'Me', dueDate: 'Today', status: 'pending' }
    setActions(prev => [a, ...prev])
    setIsRightOpen(true)
    setIsActionsOpen(true)
  }

  const handleToggleAction = (id: string) => {
    setActions(prev => prev.map(a =>
      a.id === id
        ? { ...a, status: a.status === 'done' ? 'pending' : 'done' }
        : a
    ))
  }

  const handleAddAction = (item: Omit<ActionItem, 'id'>) => {
    setActions(prev => [...prev, { ...item, id: Date.now().toString() }])
  }

  const handleResolveBlocker = (id: string) => {
    setBlockers(prev => prev.filter(b => b.id !== id))
  }

  const handlePrepClick = (meeting: MeetingPrepData) => {
    setChatInputValue(`Prep me for ${meeting.title}`)
  }

  const handleDailyBriefCTA = (cta: string) => {
    setChatInputValue(cta)
  }

  const startLiveMeeting = () => {
    setIsLiveMeeting(true)
    setMeetingStartTime(new Date())
  }

  const endLiveMeeting = () => {
    setIsLiveMeeting(false)
    setMeetingStartTime(null)
    setChatInputValue(`Debrief my ${liveMeetingName} meeting`)
  }

  return (
    <PageShell>
      <div className="flex h-screen overflow-hidden">

        {/* ── LEFT DRAWER — Conversation History ── */}
        <CollapsibleDrawer side="left" isOpen={isLeftOpen} onToggle={() => setIsLeftOpen(!isLeftOpen)} title="Conversation History">
          <div className="space-y-10">
            {historyData.map((group) => (
              <div key={group.group}>
                <h4 className="text-sm font-bold text-muted-foreground mb-4 tracking-[0.05em] uppercase">{group.group}</h4>
                <div className="space-y-1.5">
                  {group.items.map((item, i) => (
                    <button
                      key={i}
                      className="w-full text-left px-4 py-3.5 rounded-2xl hover:bg-primary/8 transition-all group border border-transparent hover:border-primary/10"
                    >
                      <p className="text-base font-medium text-foreground/70 transition-colors group-hover:text-primary leading-snug">
                        {item}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CollapsibleDrawer>

        {/* ── CENTER CANVAS ── */}
        <motion.div
          animate={{ paddingLeft: isLeftOpen ? 360 : 0, paddingRight: isRightOpen ? 360 : 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="flex-1 relative"
        >
          {/* ━━ FIXED TOP CHAT STRIP ━━ */}
          <motion.div
            animate={{ paddingLeft: isLeftOpen ? 360 : 0, paddingRight: isRightOpen ? 360 : 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-0 left-0 right-0 z-40 pt-[72px] pb-3 px-8 lg:px-14"
            style={{ backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', backgroundColor: 'rgba(var(--background-rgb, 10,18,14)/0.85)' }}
          >
            <div className="max-w-2xl mx-auto flex flex-col gap-2.5">
              {/* Live Meeting Banner — inside sticky strip */}
              <AnimatePresence>
                {isLiveMeeting && meetingStartTime && (
                  <LiveMeetingBanner
                    meetingName={liveMeetingName}
                    startTime={meetingStartTime}
                    attendeeCount={3}
                    costPerMinute={14}
                    onEndDebrief={endLiveMeeting}
                    onDismiss={() => setIsLiveMeeting(false)}
                  />
                )}
              </AnimatePresence>

              {/* Chat bar — PRIMARY FEATURE */}
              <SophiaChatBar
                externalValue={chatInputValue}
                setExternalValue={setChatInputValue}
                onSendMessage={handleSendMessage}
              />

              {/* Helper chips — compact row below input */}
              <div className="flex flex-wrap gap-2 pb-1">
                {helperChips.map((chip) => (
                  <button
                    key={chip}
                    onClick={() => setChatInputValue(chip)}
                    className="px-4 py-1.5 rounded-full border border-foreground/8 bg-muted/20 text-xs font-medium text-foreground/45 hover:text-primary hover:border-primary/25 hover:bg-primary/5 transition-all"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ━━ SCROLLABLE CONTENT ━━ */}
          <div className="overflow-y-auto custom-scrollbar h-screen pt-52 pb-16 px-8 lg:px-14 relative">
            {/* Radial bloom behind circle */}
            <div
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(74,124,89,0.07) 0%, transparent 70%)',
              }}
            />

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">

            {/* Sophia Circle */}
            <SophiaCircle onClick={() => setIsLeftOpen(!isLeftOpen)} />

            {/* Focus Score */}
            <div className="w-full mb-6">
              <FocusScore
                score={score}
                decisionRate={decisionRate}
                blockerPenalty={blockerPenalty}
                alignment={alignment}
                actionRate={actionRate}
              />
            </div>

            {/* Primary Goal */}
            <div className="w-full text-center mb-8 relative group">
              <div className="inline-block relative px-8 py-5 rounded-[2.5rem] hover:bg-card/40 transition-colors">
                <span className="block text-base italic mb-1" style={{ color: '#8A9A8C' }}>"</span>
                {isEditingGoal ? (
                  <div className="flex items-center gap-4 mb-1">
                    <input
                      autoFocus
                      className="bg-transparent text-[2rem] font-medium leading-[1.3] border-b-2 border-primary focus:outline-none text-center text-foreground max-w-lg"
                      value={tempGoalText}
                      onChange={e => setTempGoalText(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') { setGoalText(tempGoalText); setIsEditingGoal(false) } }}
                    />
                    <button
                      onClick={() => { setGoalText(tempGoalText); setIsEditingGoal(false) }}
                      className="p-3 bg-primary/10 rounded-full text-primary hover:bg-primary hover:text-white transition-all"
                    >
                      <Check size={20} />
                    </button>
                  </div>
                ) : (
                  <h2 className="text-[2rem] font-medium leading-[1.3] text-foreground tracking-tight relative cursor-default max-w-2xl text-balance">
                    {goalText}
                    <button
                      onClick={() => setIsEditingGoal(true)}
                      className="absolute -right-12 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all p-3 hover:bg-primary/10 rounded-full text-primary"
                      aria-label="Edit goal"
                    >
                      <Pencil size={16} />
                    </button>
                  </h2>
                )}
                <span className="block text-base italic mt-1" style={{ color: '#8A9A8C' }}>"</span>

                {/* Coaching tooltip on hover */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-80 p-5 rounded-[1.75rem] bg-card/95 backdrop-blur-2xl border border-primary/10 shadow-2xl opacity-0 group-hover:opacity-100 transition-all pointer-events-none z-50">
                  <p className="text-sm text-foreground/60 italic leading-relaxed" style={{ fontFamily: 'var(--font-lora), var(--font-crimson-pro), serif' }}>
                    "You're already creating conditions where people feel safe. Focus on maintaining that resonance while driving clarity."
                  </p>
                </div>
              </div>
            </div>

            {/* Daily Brief */}
            <div className="w-full">
              <DailyBrief onCTAClick={handleDailyBriefCTA} />
            </div>

            {/* Blocker Stack */}
            <div className="w-full mb-8">
              <BlockerStack blockers={blockers} onResolve={handleResolveBlocker} />
            </div>

            {/* Live meeting trigger button */}
            {!isLiveMeeting && (
              <div className="flex justify-center mb-6">
                <button
                  onClick={startLiveMeeting}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-foreground/8 bg-muted/20 text-xs font-bold text-muted-foreground hover:text-primary hover:border-primary/20 transition-all"
                >
                  <Radio size={11} />
                  Simulate Live Meeting
                </button>
              </div>
            )}

            {/* Meeting Prep */}
            <div className="w-full mb-8">
              <MeetingPrep meetings={mockMeetings} onPrepClick={handlePrepClick} />
            </div>

            {/* Feed */}
            <div className="w-full">
              <MeetingPulse customNodes={feedNodes} onCaptureDecision={handleCaptureDecision} />
            </div>

          </div>
        </div>
        </motion.div>

        {/* ── RIGHT DRAWER — Intelligence Panel ── */}
        <CollapsibleDrawer side="right" isOpen={isRightOpen} onToggle={() => setIsRightOpen(!isRightOpen)} title="Intelligence Panel">
          <div className="space-y-5">

            {/* Team Pulse */}
            <TeamSentiment initialSentiment="positive" alignment={82} />

            {/* Team Momentum */}
            <Section title="Team Momentum" icon={<Sparkles size={14} />} isOpen={isMomentumOpen} onToggle={() => setIsMomentumOpen(!isMomentumOpen)}>
              <div className="py-3">
                <TeamMomentum
                  decisionsThisWeek={decisions.length}
                  actionsCompleted={actions.filter(a => a.status === 'done').length}
                  actionsTotal={actions.length}
                  avgBlockerDays={2.3}
                />
              </div>
            </Section>

            {/* Decision Log */}
            <Section title="Decision Log" icon={<Focus size={14} />} count={decisions.length} isOpen={isDecisionsOpen} onToggle={() => setIsDecisionsOpen(!isDecisionsOpen)}>
              <div className="py-3">
                <DecisionLog decisions={decisions} />
              </div>
            </Section>

            {/* Action Items */}
            <Section title="Action Items" icon={<AlertCircle size={14} />} count={actions.filter(a => a.status !== 'done').length} isOpen={isActionsOpen} onToggle={() => setIsActionsOpen(!isActionsOpen)}>
              <div className="py-3">
                <ActionItems items={actions} onToggle={handleToggleAction} onAdd={handleAddAction} />
              </div>
            </Section>

            {/* Commitments */}
            <Section title="Commitments" icon={<Flag size={14} />} count={3} isOpen={isCommitmentsOpen} onToggle={() => setIsCommitmentsOpen(!isCommitmentsOpen)}>
              <div className="space-y-3 py-3">
                {["Upload remaining seven optic meetings ✨", "Follow up on technical hurdles (8, 9, 12)", "Review budget pause with Speaker 2"].map((c, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-muted/30 border border-foreground/5 text-sm font-medium text-foreground/70 leading-relaxed italic font-serif">
                    {c}
                  </div>
                ))}
              </div>
            </Section>

            {/* Active Practices */}
            <Section title="Active Practices" icon={<Sparkles size={14} />} isOpen={isPracticesOpen} onToggle={() => setIsPracticesOpen(!isPracticesOpen)}>
              <div className="py-3">
                <WorkingOnLens />
              </div>
            </Section>

            {/* Growth Profile */}
            <Section title="Growth Profile" icon={<AlertCircle size={14} />} isOpen={isGrowthOpen} onToggle={() => setIsGrowthOpen(!isGrowthOpen)}>
              <div className="flex justify-center pt-4">
                <GrowthConstellation dimensions={growthDimensions} />
              </div>
            </Section>

          </div>
        </CollapsibleDrawer>

      </div>

      {/* ── GLOBAL QuickCapture FAB ── */}
      <QuickCapture
        onDecision={handleNewDecision}
        onBlocker={handleNewBlocker}
        onAction={handleNewAction}
      />
    </PageShell>
  )
}

// ─── Section accordion ─────────────────────────────────────────────
function Section({ title, icon, count, isOpen, onToggle, children }: {
  title: string
  icon: React.ReactNode
  count?: number
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}) {
  return (
    <div className="border-b border-foreground/5 last:border-none pb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-3 group text-foreground/50 hover:text-primary transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="text-primary group-hover:scale-110 transition-transform">{icon}</div>
          <span className="text-sm font-bold uppercase tracking-[0.05em]">{title}</span>
          {count !== undefined && (
            <span className="text-xs font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full">{count}</span>
          )}
        </div>
        <motion.div animate={{ rotate: isOpen ? 90 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }} className="text-foreground/70 group-hover:text-primary">
          <ChevronRight size={14} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'motion/react'
import {
  X,
  Sparkles,
  ArrowRight,
  BrainCircuit,
  Compass,
  Layers,
  Cpu,
  CheckCircle2,
  Sliders,
  Zap,
  Activity,
  MessageSquare,
  Check,
  ExternalLink,
} from 'lucide-react'
import { useAudioUI } from '../context/AudioUIContext'

interface TravebieCaseStudyModalProps {
  isOpen: boolean
  onClose: () => void
}

const SECTIONS = [
  { id: 'hero', label: '01 Overview' },
  { id: 'challenge', label: '02 Challenge' },
  { id: 'shift', label: '03 The Shift' },
  { id: 'intelligence', label: '04 Intelligence' },
  { id: 'experience', label: '05 Experience' },
  { id: 'philosophy', label: '06 Philosophy' },
  { id: 'architecture', label: '07 Architecture' },
  { id: 'outcome', label: '08 Outcome' },
]

export default function TravebieCaseStudyModal({ isOpen, onClose }: TravebieCaseStudyModalProps) {
  const { playClick, playHover } = useAudioUI()
  const [activeSection, setActiveSection] = useState('hero')
  const [beforeAfterTab, setBeforeAfterTab] = useState<'before' | 'after'>('after')
  const [activeItineraryDay, setActiveItineraryDay] = useState<number>(1)
  const [simulatedPromptIndex, setSimulatedPromptIndex] = useState<number>(0)
  const [activeItineraryTab, setActiveItineraryTab] = useState<
    'days' | 'stays' | 'food' | 'budget'
  >('days')

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  const scrollToSection = (id: string) => {
    playClick()
    setActiveSection(id)
    const element = document.getElementById(`travebie-${id}`)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const promptSimulations = [
    {
      query: 'Plan a 5-day trip to Goa with a mix of relaxation and culture.',
      action: 'Initial Generation',
      response:
        'Crafted a balanced 5-day coastal journey across North & South Goa with boutique heritage stays.',
      badge: 'Intent: Destination + Duration + Style',
    },
    {
      query: 'Make it more relaxed.',
      action: 'Pacing Recalibration',
      response:
        'Adjusted schedule: removed mid-day rush, introduced 3-hour sunset beach pauses at Mandrem.',
      badge: 'Delta: Pacing modified, core stays preserved',
    },
    {
      query: 'Add water sports on Day 2.',
      action: 'Slot Insertion',
      response:
        'Injected parasailing and sea kayaking at Grand Island into Day 2 morning schedule.',
      badge: 'Delta: Single-day activity update',
    },
    {
      query: 'Keep hotels under ₹5,000 / night.',
      action: 'Cost Optimization',
      response: 'Swapped luxury resorts for high-rated heritage villas in Assagao at ₹4,200/night.',
      badge: 'Delta: Hotel filter applied, itinerary intact',
    },
    {
      query: 'Remove the last day.',
      action: 'Boundary Adjustment',
      response:
        'Condensed schedule to 4 days, recalculating total budget and airport transit timings.',
      badge: 'Delta: Duration trimmed to 4D/3N',
    },
  ]

  if (!isOpen || typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      <div className='fixed inset-0 z-[300] flex items-center justify-center overflow-hidden bg-black/95 backdrop-blur-2xl'>
        {/* Ambient background glows */}
        <div className='absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/[0.04] rounded-full blur-[140px] pointer-events-none' />
        <div className='absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-cyan-500/[0.04] rounded-full blur-[140px] pointer-events-none' />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className='relative w-full h-full md:h-[94vh] md:max-w-6xl md:rounded-[2.5rem] bg-[#07080a] border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-zinc-300'
        >
          {/* Top Sticky Header */}
          <div className='flex items-center justify-between px-6 md:px-10 py-4 md:py-5 border-b border-white/10 bg-[#090b0e]/90 backdrop-blur-md z-30 shrink-0'>
            <div className='flex items-center gap-3'>
              <div className='w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse' />
              <div>
                <div className='flex items-center gap-2'>
                  <span className='text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400'>
                    Oneverce Case Study
                  </span>
                  <span className='text-[9px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-zinc-400 font-mono'>
                    Product Evolution
                  </span>
                </div>
                <h3 className='text-sm md:text-base font-black text-white tracking-tight uppercase'>
                  Travebie · AI-First Travel Planning Experience
                </h3>
              </div>
            </div>

            <div className='flex items-center gap-2.5'>
              <a
                href='https://www.travebie.com/'
                target='_blank'
                rel='noopener noreferrer'
                className='hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 hover:text-white hover:bg-emerald-500/25 text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer'
              >
                <span>Live Site (travebie.com)</span>
                <ExternalLink size={12} />
              </a>

              {/* Close Button */}
              <button
                onClick={() => {
                  playClick()
                  onClose()
                }}
                onMouseEnter={playHover}
                aria-label='Close Case Study'
                className='w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-300 hover:text-white flex items-center justify-center transition-all cursor-pointer'
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Section Navigation Tabs Bar (Desktop) */}
          <div className='hidden md:flex items-center justify-between px-10 py-2.5 bg-black/40 border-b border-white/5 overflow-x-auto text-[10px] font-bold uppercase tracking-wider shrink-0 custom-scrollbar'>
            <div className='flex items-center gap-1'>
              {SECTIONS.map(sec => (
                <button
                  key={sec.id}
                  onClick={() => scrollToSection(sec.id)}
                  onMouseEnter={playHover}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                    activeSection === sec.id
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
                  }`}
                >
                  {sec.label}
                </button>
              ))}
            </div>
            <div className='text-[9px] text-zinc-600 font-mono flex items-center gap-1.5'>
              <span className='w-1.5 h-1.5 rounded-full bg-emerald-500' />
              <span>ESC to Exit</span>
            </div>
          </div>

          {/* Scrollable Main Content Body */}
          <div
            data-lenis-prevent
            className='flex-1 overflow-y-auto px-6 md:px-14 py-8 md:py-12 space-y-20 custom-scrollbar'
          >
            {/* 01: HERO SECTION */}
            <section id='travebie-hero' className='space-y-8 scroll-mt-6'>
              <div className='space-y-4 max-w-3xl'>
                <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest'>
                  <Sparkles size={12} />
                  <span>01 — Executive Summary</span>
                </div>
                <h1 className='text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tight leading-none'>
                  Travebie
                </h1>
                <p className='text-xl sm:text-2xl text-emerald-400 font-medium tracking-tight'>
                  Travel planning, reimagined around conversation.
                </p>
                <p className='text-zinc-400 text-base sm:text-lg leading-relaxed font-normal'>
                  Travebie started as a travel booking and journey-planning platform — a product
                  designed around destinations, itineraries, journeys and travel discovery. During
                  development, we realized that modern travel planning doesn&apos;t have to feel
                  like filling forms, browsing endless listings, or manually assembling an
                  itinerary.
                </p>
                <div className='p-4 rounded-xl bg-white/[0.02] border-l-2 border-emerald-500 text-zinc-300 italic text-sm md:text-base'>
                  &ldquo;What if planning a trip felt like talking to someone who understands how
                  you want to travel?&rdquo;
                  <span className='block text-xs font-mono uppercase tracking-widest text-zinc-500 not-italic mt-1'>
                    — The core question that created Travebie
                  </span>
                </div>
                <div className='flex items-center gap-3 pt-1'>
                  <a
                    href='https://www.travebie.com/'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 hover:text-white hover:bg-emerald-500/30 text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-emerald-500/5'
                  >
                    <span>Launch Live Platform</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>

              {/* Large Product Mockup Display */}
              <div className='relative rounded-2xl md:rounded-3xl border border-white/10 bg-zinc-950/80 p-2 sm:p-4 overflow-hidden group shadow-2xl'>
                <div className='relative rounded-xl md:rounded-2xl overflow-hidden aspect-[16/9] bg-black'>
                  <img
                    src='/assets/travebie_v2.png'
                    alt='Travebie Editorial AI Travel Companion Interface'
                    className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]'
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none' />

                  {/* Floating Mockup Overlays */}
                  <div className='absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 flex flex-wrap items-center justify-between gap-3 pointer-events-none'>
                    <div className='flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[10px] font-mono text-zinc-300'>
                      <span className='w-2 h-2 rounded-full bg-emerald-400 animate-pulse' />
                      Live AI Companion Canvas
                    </div>
                    <div className='flex items-center gap-2'>
                      <span className='px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md'>
                        Conversational Continuity
                      </span>
                      <span className='px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-md'>
                        Editorial UI
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 02: THE CHALLENGE */}
            <section
              id='travebie-challenge'
              className='space-y-8 pt-10 border-t border-white/5 scroll-mt-6'
            >
              <div className='space-y-3 max-w-3xl'>
                <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-black uppercase tracking-widest'>
                  <Compass size={12} />
                  <span>02 — The Starting Point</span>
                </div>
                <h2 className='text-2xl sm:text-4xl font-black text-white uppercase tracking-tight'>
                  The Challenge
                </h2>
                <p className='text-zinc-400 text-sm sm:text-base leading-relaxed'>
                  The original concept was heavily centered around conventional travel planning.
                  Users would browse destinations, explore journeys, work through travel
                  information, and construct their trip through a structured interface.
                </p>
                <p className='text-white text-base sm:text-lg font-bold'>
                  The problem was that travel itself isn&apos;t structured.
                </p>
              </div>

              {/* Machine vs Human Thinking Comparison */}
              <div className='grid md:grid-cols-2 gap-6'>
                {/* How Systems Think */}
                <div className='p-6 sm:p-8 rounded-2xl bg-red-950/[0.12] border border-red-500/20 space-y-4'>
                  <div className='flex items-center justify-between'>
                    <span className='text-[10px] font-black uppercase tracking-widest text-red-400'>
                      Traditional System Thinking
                    </span>
                    <span className='text-xs px-2 py-0.5 rounded bg-red-500/20 text-red-300 font-mono'>
                      Rigid Waterfall
                    </span>
                  </div>
                  <div className='p-4 rounded-xl bg-black/40 border border-red-500/10 text-xs font-mono text-zinc-400 space-y-2'>
                    <div className='flex items-center gap-2 text-red-300'>
                      <span>Step 1:</span> Destination
                    </div>
                    <div className='flex items-center gap-2 text-zinc-500'>
                      <span>Step 2:</span> Select Hotel
                    </div>
                    <div className='flex items-center gap-2 text-zinc-500'>
                      <span>Step 3:</span> Select Transport
                    </div>
                    <div className='flex items-center gap-2 text-zinc-500'>
                      <span>Step 4:</span> Select Activities
                    </div>
                    <div className='flex items-center gap-2 text-zinc-500'>
                      <span>Step 5:</span> Calculate Budget
                    </div>
                  </div>
                  <p className='text-xs text-zinc-500 leading-relaxed'>
                    Forces users into rigid sequential forms. Any change requires starting over or
                    breaking down the entire cart.
                  </p>
                </div>

                {/* How Humans Actually Think */}
                <div className='p-6 sm:p-8 rounded-2xl bg-emerald-950/[0.12] border border-emerald-500/20 space-y-4'>
                  <div className='flex items-center justify-between'>
                    <span className='text-[10px] font-black uppercase tracking-widest text-emerald-400'>
                      How Humans Actually Think
                    </span>
                    <span className='text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono'>
                      Natural Intuition
                    </span>
                  </div>
                  <div className='grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans text-zinc-300'>
                    <div className='p-3 rounded-lg bg-black/40 border border-white/5 flex items-center gap-2'>
                      <span className='text-emerald-400 font-bold'>&ldquo;</span>I have 5 days.
                    </div>
                    <div className='p-3 rounded-lg bg-black/40 border border-white/5 flex items-center gap-2'>
                      <span className='text-emerald-400 font-bold'>&ldquo;</span>
                      Somewhere peaceful.
                    </div>
                    <div className='p-3 rounded-lg bg-black/40 border border-white/5 flex items-center gap-2'>
                      <span className='text-emerald-400 font-bold'>&ldquo;</span>
                      Travelling with my family.
                    </div>
                    <div className='p-3 rounded-lg bg-black/40 border border-white/5 flex items-center gap-2'>
                      <span className='text-emerald-400 font-bold'>&ldquo;</span>
                      Don&apos;t want to spend too much.
                    </div>
                    <div className='p-3 rounded-lg bg-black/40 border border-white/5 flex items-center gap-2'>
                      <span className='text-emerald-400 font-bold'>&ldquo;</span>
                      Add beaches on Day 3?
                    </div>
                    <div className='p-3 rounded-lg bg-black/40 border border-white/5 flex items-center gap-2'>
                      <span className='text-emerald-400 font-bold'>&ldquo;</span>
                      Make the whole thing more relaxed.
                    </div>
                  </div>
                  <p className='text-xs text-emerald-400/90 leading-relaxed font-medium'>
                    We engineered Travebie so the product understands that exact way of human
                    thinking.
                  </p>
                </div>
              </div>
            </section>

            {/* 03: THE SHIFT (VISUAL BEFORE/AFTER) */}
            <section
              id='travebie-shift'
              className='space-y-8 pt-10 border-t border-white/5 scroll-mt-6'
            >
              <div className='space-y-3 max-w-3xl'>
                <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-black uppercase tracking-widest'>
                  <Layers size={12} />
                  <span>03 — The Transformation</span>
                </div>
                <h2 className='text-2xl sm:text-4xl font-black text-white uppercase tracking-tight'>
                  From Travel Planner &rarr; AI Travel Companion
                </h2>
                <p className='text-zinc-400 text-sm sm:text-base leading-relaxed'>
                  Instead of building another travel booking interface, we rebuilt Travebie around
                  one continuous loop:
                  <span className='text-white font-semibold'>
                    {' '}
                    Plan &rarr; Discuss &rarr; Modify &rarr; Refine &rarr; Explore.
                  </span>
                </p>
              </div>

              {/* Interactive Before vs After Switcher */}
              <div className='space-y-4'>
                <div className='flex items-center gap-2 p-1.5 rounded-xl bg-white/[0.04] border border-white/10 w-fit'>
                  <button
                    onClick={() => {
                      playClick()
                      setBeforeAfterTab('before')
                    }}
                    onMouseEnter={playHover}
                    className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                      beforeAfterTab === 'before'
                        ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                        : 'text-zinc-500 hover:text-white'
                    }`}
                  >
                    Conventional V1 Architecture
                  </button>
                  <button
                    onClick={() => {
                      playClick()
                      setBeforeAfterTab('after')
                    }}
                    onMouseEnter={playHover}
                    className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                      beforeAfterTab === 'after'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'text-zinc-500 hover:text-white'
                    }`}
                  >
                    Travebie AI-First Experience
                  </button>
                </div>

                <div className='p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10'>
                  {beforeAfterTab === 'before' ? (
                    <motion.div
                      key='before'
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className='space-y-6'
                    >
                      <div className='flex items-center gap-3'>
                        <span className='text-xs font-mono uppercase tracking-widest text-red-400 font-bold'>
                          [Legacy Approach] Form Fragmentation
                        </span>
                      </div>
                      <div className='grid sm:grid-cols-3 gap-4 text-xs'>
                        <div className='p-4 rounded-xl bg-black/40 border border-white/5 space-y-2'>
                          <div className='text-red-400 font-bold uppercase text-[10px] tracking-wider'>
                            01. Endless Filtering
                          </div>
                          <p className='text-zinc-400'>
                            Users navigate 20+ dropdown filters for dates, price ranges, traveler
                            tags, and amenities.
                          </p>
                        </div>
                        <div className='p-4 rounded-xl bg-black/40 border border-white/5 space-y-2'>
                          <div className='text-red-400 font-bold uppercase text-[10px] tracking-wider'>
                            02. Zero Continuity
                          </div>
                          <p className='text-zinc-400'>
                            Every query change clears the state or requires rebuilding the trip from
                            an empty canvas.
                          </p>
                        </div>
                        <div className='p-4 rounded-xl bg-black/40 border border-white/5 space-y-2'>
                          <div className='text-red-400 font-bold uppercase text-[10px] tracking-wider'>
                            03. Cognitive Overload
                          </div>
                          <p className='text-zinc-400'>
                            Walls of plain text or thousands of pins on crowded maps with zero
                            emotional context.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key='after'
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className='space-y-6'
                    >
                      <div className='flex items-center gap-3'>
                        <span className='text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold'>
                          [Oneverce V2 Paradigm] Conversational Companion
                        </span>
                      </div>
                      <div className='grid sm:grid-cols-3 gap-4 text-xs'>
                        <div className='p-4 rounded-xl bg-black/40 border border-emerald-500/20 space-y-2'>
                          <div className='text-emerald-400 font-bold uppercase text-[10px] tracking-wider'>
                            01. Natural Intent
                          </div>
                          <p className='text-zinc-300'>
                            User speaks naturally. The AI extracts destination, budget, style, and
                            companions in one turn.
                          </p>
                        </div>
                        <div className='p-4 rounded-xl bg-black/40 border border-emerald-500/20 space-y-2'>
                          <div className='text-emerald-400 font-bold uppercase text-[10px] tracking-wider'>
                            02. Stateful Memory
                          </div>
                          <p className='text-zinc-300'>
                            Remembers ongoing trip parameters; applies delta modifications rather
                            than rebuilding from scratch.
                          </p>
                        </div>
                        <div className='p-4 rounded-xl bg-black/40 border border-emerald-500/20 space-y-2'>
                          <div className='text-emerald-400 font-bold uppercase text-[10px] tracking-wider'>
                            03. Visual Editorial UI
                          </div>
                          <p className='text-zinc-300'>
                            Transforms AI responses into curated visual cards: day plans, hotels,
                            foods, and interactive budgets.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </section>

            {/* 04: THE INTELLIGENCE */}
            <section
              id='travebie-intelligence'
              className='space-y-8 pt-10 border-t border-white/5 scroll-mt-6'
            >
              <div className='space-y-3 max-w-3xl'>
                <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-black uppercase tracking-widest'>
                  <BrainCircuit size={12} />
                  <span>04 — The Intelligence</span>
                </div>
                <h2 className='text-2xl sm:text-4xl font-black text-white uppercase tracking-tight'>
                  Intent Engine &amp; Conversational Memory
                </h2>
                <p className='text-zinc-400 text-sm sm:text-base leading-relaxed'>
                  A travel assistant becomes useless if it forgets what was discussed two messages
                  ago. We built a proprietary conversational-memory architecture designed around
                  continuity.
                </p>
              </div>

              {/* Intent Recognition Chips */}
              <div className='space-y-3'>
                <span className='text-[10px] font-mono uppercase tracking-widest text-zinc-500'>
                  Entities Recognized by Intent Layer
                </span>
                <div className='flex flex-wrap gap-2'>
                  {[
                    'Destination',
                    'Budget Bounds',
                    'Duration',
                    'Traveler Type',
                    'Travel Style',
                    'Seasonality',
                    'Pacing & Timing',
                    'Curated Activities',
                    'Follow-up Modifiers',
                    'External Shared URLs',
                  ].map(entity => (
                    <span
                      key={entity}
                      className='px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-medium flex items-center gap-1.5'
                    >
                      <Check size={12} className='text-purple-400' />
                      {entity}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive Multi-turn Simulator */}
              <div className='p-6 sm:p-8 rounded-2xl bg-[#090b10] border border-white/10 space-y-6'>
                <div className='flex items-center justify-between flex-wrap gap-2'>
                  <div className='flex items-center gap-2'>
                    <MessageSquare size={16} className='text-emerald-400' />
                    <span className='text-xs font-black uppercase tracking-widest text-white'>
                      Interactive Multi-Turn Simulation
                    </span>
                  </div>
                  <span className='text-[10px] font-mono text-zinc-500'>
                    Click a prompt to witness continuous state retention
                  </span>
                </div>

                {/* Prompt Buttons */}
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5'>
                  {promptSimulations.map((sim, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        playClick()
                        setSimulatedPromptIndex(idx)
                      }}
                      onMouseEnter={playHover}
                      className={`text-left p-3 rounded-xl border text-xs transition-all cursor-pointer ${
                        simulatedPromptIndex === idx
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-white shadow-lg shadow-emerald-500/5'
                          : 'bg-white/[0.02] border-white/5 text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                      }`}
                    >
                      <div className='text-[9px] font-mono uppercase text-emerald-400 mb-1'>
                        Turn 0{idx + 1}
                      </div>
                      <div className='font-medium line-clamp-1'>&ldquo;{sim.query}&rdquo;</div>
                    </button>
                  ))}
                </div>

                {/* Active Simulation Display */}
                <div className='p-5 rounded-xl bg-black/60 border border-white/5 space-y-4'>
                  <div className='flex items-center justify-between border-b border-white/5 pb-3'>
                    <span className='text-[10px] font-mono uppercase text-zinc-500'>
                      User Query:{' '}
                      <span className='text-white font-bold'>
                        &ldquo;{promptSimulations[simulatedPromptIndex].query}&rdquo;
                      </span>
                    </span>
                    <span className='px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono'>
                      {promptSimulations[simulatedPromptIndex].badge}
                    </span>
                  </div>
                  <div className='space-y-1.5'>
                    <div className='text-[10px] font-black uppercase tracking-widest text-emerald-400'>
                      Travebie Assistant Response
                    </div>
                    <p className='text-sm text-zinc-200 font-sans leading-relaxed'>
                      {promptSimulations[simulatedPromptIndex].response}
                    </p>
                  </div>
                </div>

                <div className='p-4 rounded-xl bg-white/[0.015] border border-white/5 text-xs text-zinc-400 flex items-start gap-3'>
                  <Zap size={16} className='text-emerald-400 shrink-0 mt-0.5' />
                  <span>
                    <strong className='text-white'>Conversational Memory Architecture: </strong>
                    Tracks Current Trip State, Conversation Summary, Recent Messages, User
                    Preferences, Pending Changes, and Trip Metadata. Prevents full journey
                    recalculation, keeping token usage drastically lower and responses immediate.
                  </span>
                </div>
              </div>
            </section>

            {/* 05: THE EXPERIENCE */}
            <section
              id='travebie-experience'
              className='space-y-8 pt-10 border-t border-white/5 scroll-mt-6'
            >
              <div className='space-y-3 max-w-3xl'>
                <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest'>
                  <Activity size={12} />
                  <span>05 — From Text to Experience</span>
                </div>
                <h2 className='text-2xl sm:text-4xl font-black text-white uppercase tracking-tight'>
                  The Editorial Itinerary Experience
                </h2>
                <p className='text-zinc-400 text-sm sm:text-base leading-relaxed'>
                  Travel is visual. It is beaches, mountains, food, architecture, streets, and
                  sunsets. Instead of presenting the AI response as an unformatted wall of chat
                  text, Travebie transforms it into an interactive editorial travel exhibit.
                </p>
              </div>

              {/* Itinerary Explorer Component */}
              <div className='rounded-2xl border border-white/10 bg-[#080a0d] overflow-hidden shadow-2xl'>
                {/* Explorer Subtabs */}
                <div className='flex items-center gap-2 px-6 py-3 border-b border-white/10 bg-black/40 overflow-x-auto'>
                  <button
                    onClick={() => {
                      playClick()
                      setActiveItineraryTab('days')
                    }}
                    onMouseEnter={playHover}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      activeItineraryTab === 'days'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    Day-by-Day Journey
                  </button>
                  <button
                    onClick={() => {
                      playClick()
                      setActiveItineraryTab('stays')
                    }}
                    onMouseEnter={playHover}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      activeItineraryTab === 'stays'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    Stays &amp; Boutique Hotels
                  </button>
                  <button
                    onClick={() => {
                      playClick()
                      setActiveItineraryTab('food')
                    }}
                    onMouseEnter={playHover}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      activeItineraryTab === 'food'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    Food &amp; Coastal Dining
                  </button>
                  <button
                    onClick={() => {
                      playClick()
                      setActiveItineraryTab('budget')
                    }}
                    onMouseEnter={playHover}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      activeItineraryTab === 'budget'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    Visual Budget Breakdown
                  </button>
                </div>

                <div className='p-6 sm:p-8'>
                  {activeItineraryTab === 'days' && (
                    <div className='space-y-4'>
                      {[
                        {
                          day: 1,
                          title: 'Arrival & North Coast Relaxation',
                          vibe: 'Relaxed · Sunset',
                          items: [
                            'Check into beachfront boutique hotel in Mandrem',
                            'Sunset walk along Ashvem beach shacks',
                            'Evening dinner at Thalassa with coastal views',
                          ],
                        },
                        {
                          day: 2,
                          title: 'South Goa Beaches & Water Sports',
                          vibe: 'Adventure · Nature',
                          items: [
                            'Morning sea kayaking & parasailing at Grand Island',
                            "Lunch at Martin's Corner with authentic Goan prawn balchão",
                            'Sunset yoga at Agonda Beach cliffside',
                          ],
                        },
                        {
                          day: 3,
                          title: 'Panjim & Old Goa Heritage Trail',
                          vibe: 'Culture · Architecture',
                          items: [
                            'Fontainhas Latin Quarter heritage walk & Portuguese facades',
                            'Visit to Basilica of Bom Jesus and Se Cathedral',
                            'Local bakery tasting: Bebinca & Poee sandwiches',
                          ],
                        },
                      ].map(day => (
                        <button
                          type='button'
                          key={day.day}
                          className='w-full text-left p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/30 transition-all cursor-pointer block'
                          onClick={() => {
                            playClick()
                            setActiveItineraryDay(day.day)
                          }}
                          aria-expanded={activeItineraryDay === day.day}
                        >
                          <div className='flex items-center justify-between mb-2'>
                            <div className='flex items-center gap-3'>
                              <span className='w-6 h-6 rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-bold flex items-center justify-center font-mono'>
                                {day.day}
                              </span>
                              <h4 className='text-sm font-bold text-white'>{day.title}</h4>
                            </div>
                            <span className='text-[10px] font-mono text-zinc-500 px-2 py-0.5 rounded bg-white/5'>
                              {day.vibe}
                            </span>
                          </div>
                          {activeItineraryDay === day.day && (
                            <motion.ul
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className='mt-3 space-y-1.5 pl-9 text-xs text-zinc-400'
                            >
                              {day.items.map((item, idx) => (
                                <li key={idx} className='flex items-center gap-2'>
                                  <span className='w-1 h-1 rounded-full bg-emerald-400' />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </button>
                      ))}
                    </div>
                  )}

                  {activeItineraryTab === 'stays' && (
                    <div className='grid sm:grid-cols-2 gap-4'>
                      <div className='p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2'>
                        <div className='flex items-center justify-between'>
                          <span className='text-xs font-bold text-white'>
                            Taj Exotica Resort &amp; Spa
                          </span>
                          <span className='text-xs font-mono text-emerald-400 font-bold'>
                            ₹9,500/n
                          </span>
                        </div>
                        <p className='text-xs text-zinc-400'>
                          Benaulim, South Goa · 5-Star Luxury Beachfront Resort with private gardens
                          and Mediterranean design.
                        </p>
                        <div className='flex gap-1.5 pt-1'>
                          <span className='text-[9px] px-2 py-0.5 rounded bg-white/5 text-zinc-400'>
                            Private Beach
                          </span>
                          <span className='text-[9px] px-2 py-0.5 rounded bg-white/5 text-zinc-400'>
                            Spa Sanctuary
                          </span>
                        </div>
                      </div>
                      <div className='p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2'>
                        <div className='flex items-center justify-between'>
                          <span className='text-xs font-bold text-white'>Ahilya by the Sea</span>
                          <span className='text-xs font-mono text-emerald-400 font-bold'>
                            ₹7,200/n
                          </span>
                        </div>
                        <p className='text-xs text-zinc-400'>
                          Nerul, North Goa · Historic Portuguese villa situated right where the
                          river meets the Arabian sea.
                        </p>
                        <div className='flex gap-1.5 pt-1'>
                          <span className='text-[9px] px-2 py-0.5 rounded bg-white/5 text-zinc-400'>
                            Infinity Pool
                          </span>
                          <span className='text-[9px] px-2 py-0.5 rounded bg-white/5 text-zinc-400'>
                            Heritage Villa
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeItineraryTab === 'food' && (
                    <div className='grid sm:grid-cols-2 gap-4 text-xs'>
                      <div className='p-4 rounded-xl bg-black/40 border border-white/5 space-y-1.5'>
                        <div className='text-emerald-400 font-bold'>Gunpowder · Assagao</div>
                        <p className='text-zinc-400'>
                          South Indian &amp; Malabar delicacies served in a vibrant Portuguese
                          garden courtyard.
                        </p>
                      </div>
                      <div className='p-4 rounded-xl bg-black/40 border border-white/5 space-y-1.5'>
                        <div className='text-emerald-400 font-bold'>
                          Vinayak Family Restaurant · Assagao
                        </div>
                        <p className='text-zinc-400'>
                          Legendary authentic Goan fish thali with fresh catch overlooking lush
                          green paddy fields.
                        </p>
                      </div>
                    </div>
                  )}

                  {activeItineraryTab === 'budget' && (
                    <div className='space-y-4 text-xs'>
                      <div className='flex items-center justify-between text-zinc-300'>
                        <span className='font-bold uppercase tracking-wider text-[10px] text-zinc-500'>
                          Estimated Total Budget
                        </span>
                        <span className='font-mono font-bold text-emerald-400 text-sm'>
                          ₹42,500 for 2 Adults
                        </span>
                      </div>
                      <div className='h-3 w-full rounded-full bg-white/5 overflow-hidden flex'>
                        <div className='bg-emerald-500 h-full w-[45%]' title='Stays 45%' />
                        <div className='bg-cyan-500 h-full w-[25%]' title='Dining 25%' />
                        <div className='bg-purple-500 h-full w-[20%]' title='Activities 20%' />
                        <div className='bg-amber-500 h-full w-[10%]' title='Local Transit 10%' />
                      </div>
                      <div className='grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-[10px] font-mono'>
                        <div className='flex items-center gap-1.5'>
                          <span className='w-2 h-2 rounded-full bg-emerald-500' />
                          <span>Stays (45%)</span>
                        </div>
                        <div className='flex items-center gap-1.5'>
                          <span className='w-2 h-2 rounded-full bg-cyan-500' />
                          <span>Dining (25%)</span>
                        </div>
                        <div className='flex items-center gap-1.5'>
                          <span className='w-2 h-2 rounded-full bg-purple-500' />
                          <span>Activities (20%)</span>
                        </div>
                        <div className='flex items-center gap-1.5'>
                          <span className='w-2 h-2 rounded-full bg-amber-500' />
                          <span>Transit (10%)</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* 06: THE DESIGN PHILOSOPHY */}
            <section
              id='travebie-philosophy'
              className='space-y-8 pt-10 border-t border-white/5 scroll-mt-6'
            >
              <div className='space-y-3 max-w-3xl'>
                <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-black uppercase tracking-widest'>
                  <Sliders size={12} />
                  <span>06 — Editorial Design Philosophy</span>
                </div>
                <h2 className='text-2xl sm:text-4xl font-black text-white uppercase tracking-tight'>
                  &ldquo;Less Information. More Experience.&rdquo;
                </h2>
                <p className='text-zinc-400 text-sm sm:text-base leading-relaxed'>
                  Rather than filling the screen with chaotic cards, intense gradients, and
                  relentless badges, we executed an editorial travel aesthetic grounded in three
                  fundamental axioms:
                </p>
              </div>

              <div className='grid sm:grid-cols-3 gap-6'>
                <div className='p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3'>
                  <div className='w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs font-mono'>
                    01
                  </div>
                  <h3 className='text-base font-bold text-white'>AI generates the depth.</h3>
                  <p className='text-xs text-zinc-400 leading-relaxed'>
                    The underlying models extract rich context, historical trivia, timing nuances,
                    and costs.
                  </p>
                </div>
                <div className='p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3'>
                  <div className='w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-xs font-mono'>
                    02
                  </div>
                  <h3 className='text-base font-bold text-white'>
                    The interface controls the density.
                  </h3>
                  <p className='text-xs text-zinc-400 leading-relaxed'>
                    Progressive disclosure ensures details stay tucked away until specifically asked
                    for by the traveler.
                  </p>
                </div>
                <div className='p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3'>
                  <div className='w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold text-xs font-mono'>
                    03
                  </div>
                  <h3 className='text-base font-bold text-white'>
                    The user decides what to explore.
                  </h3>
                  <p className='text-xs text-zinc-400 leading-relaxed'>
                    Travel planning feels exciting and liberating, never like reading a technical
                    manual.
                  </p>
                </div>
              </div>
            </section>

            {/* 07: UNDER THE HOOD (ENGINEERING ARCHITECTURE) */}
            <section
              id='travebie-architecture'
              className='space-y-8 pt-10 border-t border-white/5 scroll-mt-6'
            >
              <div className='space-y-3 max-w-3xl'>
                <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-widest'>
                  <Cpu size={12} />
                  <span>07 — Under The Hood</span>
                </div>
                <h2 className='text-2xl sm:text-4xl font-black text-white uppercase tracking-tight'>
                  Performance &amp; Technical Architecture
                </h2>
                <p className='text-zinc-400 text-sm sm:text-base leading-relaxed'>
                  Streaming AI generation can easily bog down web interfaces if not engineered
                  carefully. We architected Travebie with surgical frontend and streaming hygiene.
                </p>
              </div>

              {/* Engineering Highlights Grid */}
              <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs'>
                {[
                  {
                    title: 'Modular Prompt Architecture',
                    desc: 'Isolated sub-prompts for intent extraction, hotel filtering, and activity enrichment to ensure fast token returns.',
                  },
                  {
                    title: 'Streaming Response Engine',
                    desc: 'Server-sent events (SSE) channel delivering instant perceived response time (<400ms TTFB).',
                  },
                  {
                    title: 'Debounced State Updates',
                    desc: 'Batched streaming tokens to eliminate React render churn and maintain a rock-solid 60fps UI.',
                  },
                  {
                    title: 'Subtree Memoization',
                    desc: 'React.memo boundaries around inactive day cards and map markers preventing re-render cascades.',
                  },
                  {
                    title: 'Zero Bloat Dependencies',
                    desc: 'Pure, lightweight custom CSS and native web primitives without heavy extraneous bundles.',
                  },
                  {
                    title: 'Full ARIA Accessibility',
                    desc: 'Live announcements for generated turns, screen-reader compatibility, and prefers-reduced-motion.',
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className='p-5 rounded-xl bg-white/[0.02] border border-white/5 space-y-2'
                  >
                    <div className='font-bold text-white flex items-center gap-2'>
                      <CheckCircle2 size={14} className='text-emerald-400' />
                      {item.title}
                    </div>
                    <p className='text-zinc-400 leading-relaxed font-sans'>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 08: THE OUTCOME & WHAT ONEVERCE BUILT */}
            <section
              id='travebie-outcome'
              className='space-y-8 pt-10 border-t border-white/5 scroll-mt-6 pb-12'
            >
              <div className='p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-white/[0.04] to-emerald-950/[0.15] border border-emerald-500/30 text-center space-y-6 relative overflow-hidden'>
                <div className='absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none' />

                <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-black uppercase tracking-widest'>
                  08 — The Outcome
                </div>

                <blockquote className='text-2xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight max-w-4xl mx-auto leading-tight'>
                  &ldquo;We didn&apos;t build another travel planner.
                  <br className='hidden sm:block' /> We built a conversation around travel.&rdquo;
                </blockquote>

                <div className='max-w-2xl mx-auto text-zinc-400 text-sm sm:text-base leading-relaxed space-y-3 font-normal'>
                  <p>
                    Travebie demonstrates how{' '}
                    <strong className='text-white'>Oneverce Solutions</strong> approaches product
                    development:
                  </p>
                  <p className='text-zinc-300 font-medium'>
                    We don&apos;t just build the requested interface. We question the experience. We
                    identify friction. We rethink the interaction. We engineer the system behind it.
                    And we build toward what the product should become.
                  </p>
                </div>

                <div className='pt-4 flex flex-wrap items-center justify-center gap-4'>
                  <a
                    href='https://www.travebie.com/'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='px-8 py-4 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 hover:text-white hover:bg-emerald-500/30 font-black uppercase tracking-widest text-xs transition-all cursor-pointer flex items-center gap-2 shadow-xl shadow-emerald-500/10'
                  >
                    <span>Visit Live Platform</span>
                    <ExternalLink size={14} />
                  </a>
                  <button
                    onClick={() => {
                      playClick()
                      onClose()
                      window.dispatchEvent(new CustomEvent('open-contact-modal'))
                    }}
                    onMouseEnter={playHover}
                    className='px-8 py-4 rounded-full bg-white text-black font-black uppercase tracking-widest text-xs hover:bg-zinc-200 transition-all cursor-pointer flex items-center gap-2 shadow-xl shadow-white/10 hover:scale-105'
                  >
                    <span>Start Your Product Evolution</span>
                    <ArrowRight size={16} />
                  </button>
                  <button
                    onClick={() => {
                      playClick()
                      onClose()
                    }}
                    onMouseEnter={playHover}
                    className='px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all cursor-pointer'
                  >
                    Close Dossier
                  </button>
                </div>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body,
  )
}

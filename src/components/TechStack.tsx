import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  Code2,
  Server,
  Database,
  Cpu,
  Layers,
  Globe,
  Zap,
  Cloud,
  Terminal,
  BrainCircuit,
  Sparkles,
  Radio,
  CreditCard,
  GitBranch,
  Boxes,
} from 'lucide-react'
import { useAudioUI } from '../context/AudioUIContext'

interface TechItem {
  name: string
  category: 'Frontend' | 'Backend' | 'AI' | 'Cloud & Data'
  badge: string
  icon: React.ReactNode
  color: string
  glowColor: string
}

const techStack: TechItem[] = [
  {
    name: 'Next.js 15',
    category: 'Frontend',
    badge: 'App Router & SSR',
    icon: <Globe className='w-5 h-5' />,
    color: 'text-white',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(255,255,255,0.12)]',
  },
  {
    name: 'React 19',
    category: 'Frontend',
    badge: 'Server Actions & UI',
    icon: <Code2 className='w-5 h-5' />,
    color: 'text-cyan-400',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]',
  },
  {
    name: 'TypeScript',
    category: 'Frontend',
    badge: 'Strict Type-Safety',
    icon: <Terminal className='w-5 h-5' />,
    color: 'text-blue-400',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(96,165,250,0.15)]',
  },
  {
    name: 'Tailwind CSS v4',
    category: 'Frontend',
    badge: 'Engine-Level CSS',
    icon: <Sparkles className='w-5 h-5' />,
    color: 'text-teal-400',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(45,212,191,0.15)]',
  },
  {
    name: 'Framer Motion',
    category: 'Frontend',
    badge: '60fps Physics Motion',
    icon: <Zap className='w-5 h-5' />,
    color: 'text-purple-400',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(192,132,252,0.15)]',
  },
  {
    name: 'Gemini AI',
    category: 'AI',
    badge: 'LLMs & Function Calling',
    icon: <BrainCircuit className='w-5 h-5' />,
    color: 'text-emerald-400',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(52,211,153,0.15)]',
  },
  {
    name: 'Python & FastAPI',
    category: 'AI',
    badge: 'Async ML Pipelines',
    icon: <Cpu className='w-5 h-5' />,
    color: 'text-amber-400',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(251,191,36,0.15)]',
  },
  {
    name: 'Node.js',
    category: 'Backend',
    badge: 'High-Concurrency Runtime',
    icon: <Server className='w-5 h-5' />,
    color: 'text-emerald-400',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(52,211,153,0.15)]',
  },
  {
    name: 'Express & Nest',
    category: 'Backend',
    badge: 'Microservices & REST',
    icon: <Layers className='w-5 h-5' />,
    color: 'text-red-400',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(248,113,113,0.15)]',
  },
  {
    name: 'WebSockets',
    category: 'Backend',
    badge: 'Real-Time Event Streams',
    icon: <Radio className='w-5 h-5' />,
    color: 'text-indigo-400',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(129,140,248,0.15)]',
  },
  {
    name: 'PostgreSQL',
    category: 'Cloud & Data',
    badge: 'ACID Relational Core',
    icon: <Database className='w-5 h-5' />,
    color: 'text-sky-400',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(56,189,248,0.15)]',
  },
  {
    name: 'Prisma ORM',
    category: 'Cloud & Data',
    badge: 'Type-Safe Data Layer',
    icon: <Layers className='w-5 h-5' />,
    color: 'text-emerald-300',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(110,231,183,0.15)]',
  },
  {
    name: 'Redis & Upstash',
    category: 'Cloud & Data',
    badge: 'Sub-1ms Global Cache',
    icon: <Zap className='w-5 h-5' />,
    color: 'text-rose-400',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(251,113,133,0.15)]',
  },
  {
    name: 'MongoDB',
    category: 'Cloud & Data',
    badge: 'Distributed Document Store',
    icon: <Database className='w-5 h-5' />,
    color: 'text-green-400',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(74,222,128,0.15)]',
  },
  {
    name: 'Docker',
    category: 'Cloud & Data',
    badge: 'Container Orchestration',
    icon: <Boxes className='w-5 h-5' />,
    color: 'text-blue-400',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(96,165,250,0.15)]',
  },
  {
    name: 'Vercel Edge',
    category: 'Cloud & Data',
    badge: 'Sub-50ms Global Deploy',
    icon: <Cloud className='w-5 h-5' />,
    color: 'text-zinc-200',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(255,255,255,0.12)]',
  },
  {
    name: 'Stripe API',
    category: 'Backend',
    badge: 'FinTech Checkout Engine',
    icon: <CreditCard className='w-5 h-5' />,
    color: 'text-violet-400',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(167,139,250,0.15)]',
  },
  {
    name: 'GitHub CI/CD',
    category: 'Cloud & Data',
    badge: 'Automated Deploy Gates',
    icon: <GitBranch className='w-5 h-5' />,
    color: 'text-zinc-400',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(255,255,255,0.12)]',
  },
]

const CATEGORIES = ['All', 'Frontend', 'Backend', 'AI', 'Cloud & Data'] as const

export default function TechStack() {
  const { playHover, playClick } = useAudioUI()
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All')

  const filteredStack =
    selectedCategory === 'All'
      ? techStack
      : techStack.filter(item => item.category === selectedCategory)

  return (
    <section
      id='tech-stack'
      aria-labelledby='tech-stack-heading'
      className='py-16 sm:py-24 bg-[#050505] border-y border-white/5 relative overflow-hidden'
    >
      {/* Background ambient lighting */}
      <div className='absolute top-0 right-1/4 w-96 h-96 bg-blue-500/[0.02] rounded-full blur-[120px] pointer-events-none' />
      <div className='absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/[0.02] rounded-full blur-[120px] pointer-events-none' />

      <div className='max-w-7xl mx-auto px-6 md:px-12 relative z-10'>
        {/* Section Header */}
        <div className='text-center mb-10 md:mb-14'>
          <div className='flex items-center justify-center gap-3 mb-6'>
            <div className='w-2 h-2 bg-blue-500 rounded-full animate-pulse' />
            <span className='text-zinc-500 font-bold uppercase tracking-[0.4em] text-[10px]'>
              Under the Hood
            </span>
            <div className='w-2 h-2 bg-blue-500 rounded-full animate-pulse' />
          </div>
          <h2 id='tech-stack-heading' className='heading-xl text-white uppercase mb-4'>
            Built With Modern Technologies
          </h2>
          <p className='text-zinc-400 text-sm sm:text-base max-w-xl mx-auto font-medium leading-relaxed'>
            Engineered with modern, battle-tested technologies. Zero legacy bloat, sub-second
            latency, and production-grade architectural scalability.
          </p>

          {/* Category Filter Pills */}
          <div className='flex flex-wrap items-center justify-center gap-2 mt-8'>
            {CATEGORIES.map(category => (
              <button
                key={category}
                type='button'
                onClick={() => {
                  playClick()
                  setSelectedCategory(category)
                }}
                onMouseEnter={playHover}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-white text-black shadow-lg shadow-white/10'
                    : 'bg-white/[0.03] text-zinc-400 border border-white/5 hover:border-white/20 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Tech Grid */}
        <motion.div
          layout
          className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4'
        >
          <AnimatePresence mode='popLayout'>
            {filteredStack.map((tech, idx) => (
              <motion.div
                key={tech.name}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ delay: idx * 0.02, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={playHover}
                className={`group p-4 sm:p-5 rounded-2xl bg-zinc-950/80 border border-white/5 hover:border-white/20 transition-all duration-300 flex flex-col justify-between text-center relative overflow-hidden ${tech.glowColor}`}
              >
                {/* Subtle top indicator */}
                <div className='absolute top-0 left-1/2 -translate-x-1/2 w-12 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity' />

                <div>
                  <div
                    className={`w-10 h-10 mx-auto rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110 ${tech.color}`}
                  >
                    {tech.icon}
                  </div>
                  <div className='text-sm sm:text-base font-bold text-white group-hover:text-white transition-colors tracking-tight'>
                    {tech.name}
                  </div>
                </div>

                <div className='mt-3 pt-3 border-t border-white/5 space-y-1'>
                  <div className='text-[8px] font-mono text-zinc-400 line-clamp-1'>
                    {tech.badge}
                  </div>
                  <div className='text-[8px] font-black uppercase tracking-wider text-zinc-500'>
                    {tech.category}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

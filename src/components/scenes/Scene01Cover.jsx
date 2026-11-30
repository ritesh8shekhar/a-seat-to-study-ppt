import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { PROJECT_META } from '../../data/projectData'

export default function Scene01Cover({ onNext }) {
  const nodes = Array.from({ length: 18 }, (_, i) => {
    const col = i % 6
    const row = Math.floor(i / 6)
    const isQuiet = col < 3
    return { id: i, col, row, isQuiet, delay: (col + row) * 0.28 }
  })

  return (
    <div className="relative h-full w-full flex flex-col justify-between px-8 sm:px-16 lg:px-24 py-10 overflow-hidden">
      <motion.div
        animate={{ opacity: [0.22, 0.36, 0.22], scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-40 -left-32 w-[540px] h-[540px] rounded-full bg-cobalt-600/30 blur-[140px]"
      />
      <motion.div
        animate={{ opacity: [0.2, 0.34, 0.2], scale: [1.06, 0.96, 1.06] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-40 -right-32 w-[540px] h-[540px] rounded-full bg-emerald-500/25 blur-[140px]"
      />

      <div className="pointer-events-none absolute right-6 lg:right-16 top-1/2 -translate-y-1/2 hidden md:block opacity-65">
        <svg width="380" height="260" viewBox="0 0 380 260" className="overflow-visible">
          <line x1="190" y1="15" x2="190" y2="245" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
          <text x="90" y="14" textAnchor="middle" fill="#60A5FA" fontSize="9" fontWeight="700" letterSpacing="2">
            QUIET WING
          </text>
          <text x="290" y="14" textAnchor="middle" fill="#34D399" fontSize="9" fontWeight="700" letterSpacing="2">
            SOCIAL WING
          </text>

          {nodes.map((n) => {
            const cx = 36 + n.col * 62
            const cy = 54 + n.row * 74
            return (
              <g key={n.id}>
                <rect
                  x={cx - 16}
                  y={cy - 10}
                  width="32"
                  height="16"
                  rx="4"
                  fill="rgba(255,255,255,0.03)"
                  stroke={n.isQuiet ? 'rgba(96,165,250,0.28)' : 'rgba(52,211,153,0.28)'}
                  strokeWidth="1"
                />
                <motion.circle
                  cx={cx}
                  cy={cy + 14}
                  r="4"
                  fill={n.isQuiet ? '#60A5FA' : '#34D399'}
                  animate={{ opacity: [0.25, 0.95, 0.25], r: [3.5, 4.8, 3.5] }}
                  transition={{ duration: 3.4, repeat: Infinity, delay: n.delay, ease: 'easeInOut' }}
                />
              </g>
            )
          })}
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5"
      >
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold tracking-widest text-cobalt-300">
            {PROJECT_META.code} • {PROJECT_META.appName.toUpperCase()}
          </span>
          <span className="text-xs sm:text-sm text-slate-400 font-medium">
            {PROJECT_META.course} • {PROJECT_META.institution}
          </span>
        </div>

        <div className="text-xs sm:text-sm text-slate-300">
          Mentor: <span className="font-bold text-white">{PROJECT_META.mentor}</span>
        </div>
      </motion.div>

      <div className="relative z-10 max-w-3xl my-auto py-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-emerald-400 mb-4"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Final Design Thinking Showcase</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.02] text-white"
        >
          A Seat to{' '}
          <span className="bg-gradient-to-r from-cobalt-400 via-violet-300 to-emerald-400 bg-clip-text text-transparent">
            Study.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.34 }}
          className="mt-5 text-lg sm:text-2xl font-light text-slate-300 max-w-xl leading-relaxed"
        >
          {PROJECT_META.tagline} Colour-coded spatial zoning paired with the{' '}
          <span className="text-white font-medium">{PROJECT_META.appName}</span> discovery platform.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.48 }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <button
            onClick={onNext}
            className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-white text-obsidian-950 font-extrabold text-sm hover:bg-cobalt-300 transition-colors shadow-xl"
          >
            <span>Start Presentation</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="flex items-center gap-4 text-xs text-slate-400 pl-2">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cobalt-400" /> Blue Quiet Zone
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" /> Green Collaborative Zone
            </span>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.6 }}
        className="relative z-10 border-t border-white/10 pt-5 grid grid-cols-2 sm:grid-cols-4 gap-4"
      >
        {PROJECT_META.team.map((member) => (
          <div key={member.regNo} className="flex flex-col">
            <span className="text-xs sm:text-sm font-bold text-white">{member.name}</span>
            <span className="text-xs font-mono text-slate-400 mt-0.5">{member.regNo}</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

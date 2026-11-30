import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, MessageCircle, Compass, Sparkles, CheckCircle2 } from 'lucide-react'
import { SURVEY_STATS, SURVEY_PHOTOS } from '../../data/projectData'

const ACCENT_MAP = {
  cobalt: {
    stroke: '#60A5FA',
    glow: 'rgba(96, 165, 250, 0.35)',
    badge: 'bg-cobalt-500/15 text-cobalt-300 border-cobalt-400/30',
    pct: '62.5%',
  },
  violet: {
    stroke: '#A78BFA',
    glow: 'rgba(167, 139, 250, 0.35)',
    badge: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
    pct: '62.5%',
  },
  champagne: {
    stroke: '#FCD34D',
    glow: 'rgba(252, 211, 77, 0.35)',
    badge: 'bg-champagne-400/15 text-champagne-200 border-champagne-300/30',
    pct: '62.5%',
  },
  emerald: {
    stroke: '#34D399',
    glow: 'rgba(52, 211, 153, 0.35)',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    pct: '68.8%',
  },
}

export default function Scene04Research() {
  const [activeInquiry, setActiveInquiry] = useState(0)
  const [selectedStat, setSelectedStat] = useState(SURVEY_STATS[3].id)

  const radius = 28
  const circumference = 2 * Math.PI * radius

  const inquiryDetails = [
    {
      tag: 'Campus Inquiry 01 • Outdoor Peer Discussion',
      takeaway: 'Students lose 10–15 minutes walking across floors just to judge noise levels.',
      quote: '“We never know which section allows group discussion until someone asks us to lower our voice.”',
    },
    {
      tag: 'Campus Inquiry 02 • Solo vs. Group Friction',
      takeaway: 'Solo readers prefer predictable quiet zones rather than asking peers to move.',
      quote: '“Even two people whispering nearby breaks concentration during exam revision.”',
    },
    {
      tag: 'Campus Inquiry 03 • Indoor Study-Hall Observation',
      takeaway: 'Unmarked seating mixes silent readers and project teams in the exact same bay.',
      quote: '“Clear visual separation right at the entrance would solve half the confusion immediately.”',
    },
  ]

  return (
    <div className="h-full w-full flex flex-col justify-center px-6 sm:px-14 lg:px-20 py-8 overflow-y-auto">
      <div className="max-w-7xl w-full mx-auto">
        {/* Top Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-end justify-between gap-4 mb-6"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.24em] text-cobalt-400">
              <Sparkles className="w-3.5 h-3.5" /> 04 • Empathy &amp; CP2 Research Evidence
            </span>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Survey Insights &amp; Campus Field Conversations
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full studio-glass-elevated border border-white/15 text-xs font-semibold text-slate-200">
            <BarChart3 className="w-4 h-4 text-emerald-400" />
            <span>CP2 Quantitative Sample:</span>
            <span className="px-2 py-0.5 rounded-full bg-white text-obsidian-950 font-mono font-extrabold">
              n = 16
            </span>
          </div>
        </motion.div>

        {/* Main 12-Column Asymmetric Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Cols: 2x2 Modern Radial Ring Metric Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SURVEY_STATS.map((stat, idx) => {
              const theme = ACCENT_MAP[stat.color] || ACCENT_MAP.cobalt
              const ratio = stat.count / stat.total
              const strokeDashoffset = circumference * (1 - ratio)
              const isSelected = selectedStat === stat.id

              return (
                <motion.button
                  key={stat.id}
                  type="button"
                  onClick={() => setSelectedStat(stat.id)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.08 }}
                  className={`text-left rounded-3xl p-5 transition-all flex flex-col justify-between border ${
                    isSelected
                      ? 'studio-glass-elevated border-white/30 scale-[1.01] shadow-2xl'
                      : 'studio-glass hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    {/* Animated Circular Progress Ring */}
                    <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                      <svg className="w-16 h-16 -rotate-90" viewBox="0 0 68 68">
                        <circle
                          cx="34"
                          cy="34"
                          r={radius}
                          fill="transparent"
                          stroke="rgba(255,255,255,0.08)"
                          strokeWidth="5.5"
                        />
                        <motion.circle
                          cx="34"
                          cy="34"
                          r={radius}
                          fill="transparent"
                          stroke={theme.stroke}
                          strokeWidth="5.5"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          initial={{ strokeDashoffset: circumference }}
                          animate={{ strokeDashoffset }}
                          transition={{ duration: 1, delay: 0.2 + idx * 0.1, ease: 'easeOut' }}
                          style={{ filter: `drop-shadow(0 0 6px ${theme.glow})` }}
                        />
                      </svg>
                      <span className="absolute font-mono text-xs font-extrabold text-white">
                        {stat.count}/{stat.total}
                      </span>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-full border font-mono text-[11px] font-bold ${theme.badge}`}
                    >
                      {theme.pct}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display text-base font-bold text-white leading-snug">
                      {stat.label}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{stat.desc}</p>
                  </div>
                </motion.button>
              )
            })}
          </div>

          {/* Right 5 Cols: Interactive Field Inquiry & Qualitative Synthesis Card */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-5 studio-glass-elevated rounded-3xl p-6 flex flex-col justify-between border border-white/15"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
                  <Compass className="w-4 h-4" /> Campus Field Conversations
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  0{activeInquiry + 1} / 03
                </span>
              </div>

              {/* Segmented Pill Switcher */}
              <div className="grid grid-cols-3 gap-2 p-1 rounded-2xl bg-obsidian-950/90 border border-white/10 mb-5">
                {SURVEY_PHOTOS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveInquiry(i)}
                    className={`py-2 rounded-xl text-xs font-bold transition-all ${
                      activeInquiry === i
                        ? 'bg-white text-obsidian-950 shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Inquiry 0{i + 1}
                  </button>
                ))}
              </div>

              {/* Active Inquiry Highlight Card */}
              <motion.div
                key={activeInquiry}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl bg-gradient-to-br from-obsidian-900 to-obsidian-950 border border-white/10 p-5 space-y-3.5"
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-cobalt-300">
                  {inquiryDetails[activeInquiry].tag}
                </div>

                <h3 className="font-display text-lg font-bold text-white leading-snug">
                  {SURVEY_PHOTOS[activeInquiry].title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {SURVEY_PHOTOS[activeInquiry].caption}
                </p>

                <blockquote className="rounded-xl bg-white/[0.04] border-l-2 border-l-emerald-400 px-3.5 py-2.5 text-xs italic text-slate-200">
                  {inquiryDetails[activeInquiry].quote}
                </blockquote>

                <div className="flex items-start gap-2 text-xs text-emerald-300 font-medium pt-1">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{inquiryDetails[activeInquiry].takeaway}</span>
                </div>
              </motion.div>
            </div>

            <div className="mt-5 pt-3.5 border-t border-white/10 flex items-start gap-2.5 text-[11px] text-slate-400">
              <MessageCircle className="w-4 h-4 text-cobalt-400 shrink-0 mt-0.5" />
              <span>
                Library &amp; hostel student conversations directly validated the need for colour-coded
                Quiet vs. Collaborative zones.
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
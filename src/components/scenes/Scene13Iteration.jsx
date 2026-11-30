import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  VolumeX,
  Users,
  XCircle,
  CheckCircle2,
  Sparkles,
  Eye,
  Layers,
} from 'lucide-react'

export default function Scene13Iteration() {
  const [activeView, setActiveView] = useState('compare') // 'compare' | 'v1' | 'v2'

  const improvements = [
    {
      title: 'Instant Zone Identity',
      before: 'Monochrome neutral board blended into hallway walls.',
      after: 'High-contrast Cobalt Blue (Quiet) vs. Emerald Green (Group) headers.',
    },
    {
      title: 'Clear Acoustic Rules',
      before: 'No behavioral cues—students guessed whether talking was allowed.',
      after: 'Explicit silent vs. discussion expectations readable in 2 seconds.',
    },
    {
      title: 'Doorway Readability',
      before: 'Small generic text required stopping right at the door.',
      after: 'Bold display typography & zone badges visible from across the hall.',
    },
  ]

  return (
    <div className="h-full w-full flex flex-col justify-center px-6 sm:px-14 lg:px-20 py-8 overflow-y-auto">
      <div className="max-w-7xl w-full mx-auto">
        {/* Header + View Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-end justify-between gap-4 mb-6"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.24em] text-cobalt-400">
              <Sparkles className="w-3.5 h-3.5" /> 13 • Prototype Iteration
            </span>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Before vs. After Entrance Signage Refinement
            </h2>
          </div>

          <div className="inline-flex rounded-full studio-glass p-1 border border-white/10 text-xs font-semibold">
            {[
              { id: 'compare', label: 'Side-by-Side' },
              { id: 'v1', label: 'Focus v1.0' },
              { id: 'v2', label: 'Focus v2.0' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveView(tab.id)}
                className={`px-4 py-1.5 rounded-full transition-all ${
                  activeView === tab.id
                    ? 'bg-white text-obsidian-950 font-bold shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Main Visual Evolution Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch mb-5">
          {/* BEFORE: Version 1.0 Card */}
          <motion.div
            animate={{
              opacity: activeView === 'v2' ? 0.35 : 1,
              scale: activeView === 'v1' ? 1.02 : 1,
            }}
            className="lg:col-span-5 rounded-3xl bg-slate-900/75 border border-dashed border-slate-600/80 p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono font-bold uppercase text-slate-400">
                  Version 1.0 • Initial Rough Concept
                </span>
                <Layers className="w-4 h-4 text-slate-500" />
              </div>

              {/* Simulated Plain v1 Doorway Sign */}
              <div className="rounded-2xl bg-slate-800/80 border border-slate-700 p-6 text-center my-2">
                <div className="text-[11px] uppercase tracking-widest text-slate-400">
                  Study Hall Entrance
                </div>
                <div className="mt-1.5 font-display text-xl font-semibold text-slate-200">
                  General Study Area (Silent / Group)
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  Please maintain discipline inside the study room.
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-xs text-rose-300/90">
              <XCircle className="w-4 h-4 shrink-0" />
              <span>Ambiguous rules • No colour distinction • Low scan speed</span>
            </div>
          </motion.div>

          {/* Center Evolution Connector */}
          <div className="lg:col-span-1 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full studio-glass-elevated border border-white/15 flex items-center justify-center text-emerald-400 rotate-90 lg:rotate-0">
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>

          {/* AFTER: Version 2.0 Card */}
          <motion.div
            animate={{
              opacity: activeView === 'v1' ? 0.35 : 1,
              scale: activeView === 'v2' ? 1.02 : 1,
            }}
            className="lg:col-span-6 studio-glass-elevated rounded-3xl p-6 border border-emerald-400/35 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-[11px] font-mono font-bold uppercase text-emerald-300">
                  Version 2.0 • Refined Colour-Coded System
                </span>
                <Eye className="w-4 h-4 text-emerald-400" />
              </div>

              {/* Dual Refined Doorway Signs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-2">
                <div className="rounded-2xl overflow-hidden border border-cobalt-400/50 bg-cobalt-950/40">
                  <div className="bg-cobalt-600 px-3.5 py-2 flex items-center justify-between text-[11px] font-extrabold text-white">
                    <span className="inline-flex items-center gap-1.5">
                      <VolumeX className="w-3.5 h-3.5" /> BLUE ZONE
                    </span>
                    <span>SILENT</span>
                  </div>
                  <div className="p-4">
                    <div className="font-display text-base font-extrabold text-white leading-snug">
                      QUIET / INDIVIDUAL STUDY
                    </div>
                    <div className="mt-2 text-[11px] text-cobalt-200">
                      • Phones silent • Deep focus
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-emerald-400/50 bg-emerald-950/40">
                  <div className="bg-emerald-600 px-3.5 py-2 flex items-center justify-between text-[11px] font-extrabold text-white">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" /> GREEN ZONE
                    </span>
                    <span>SOCIAL</span>
                  </div>
                  <div className="p-4">
                    <div className="font-display text-base font-extrabold text-white leading-snug">
                      COLLABORATIVE / GROUP STUDY
                    </div>
                    <div className="mt-2 text-[11px] text-emerald-200">
                      • Discussions welcome • Teamwork
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-xs text-emerald-300 font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>2-second visual recognition • Zero acoustic guesswork</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom 3-Column Improvement Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {improvements.map((item) => (
            <div key={item.title} className="studio-glass rounded-2xl p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-white mb-2">
                {item.title}
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="text-slate-400 flex items-start gap-1.5">
                  <span className="text-rose-400 font-bold">v1:</span>
                  <span>{item.before}</span>
                </div>
                <div className="text-slate-200 flex items-start gap-1.5">
                  <span className="text-emerald-400 font-bold">v2:</span>
                  <span>{item.after}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { VolumeX, Users, Check } from 'lucide-react'

export default function Scene09Solution() {
  const [focus, setFocus] = useState('both')

  return (
    <div className="h-full w-full flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-10 overflow-y-auto">
      <div className="max-w-6xl w-full mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-cobalt-400">
              09 • The Complete Two-Zone Solution
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
              Colour-Coded Entrance Signage
            </h2>
          </div>

          <div className="inline-flex rounded-full studio-glass p-1 text-xs font-semibold">
            {[
              { id: 'both', label: 'Both Zones' },
              { id: 'blue', label: 'Blue Quiet' },
              { id: 'green', label: 'Green Group' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setFocus(t.id)}
                className={`px-4 py-1.5 rounded-full transition-all ${
                  focus === t.id ? 'bg-white text-obsidian-950 font-bold' : 'text-slate-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <motion.div
            animate={{ opacity: focus === 'green' ? 0.35 : 1, scale: focus === 'blue' ? 1.02 : 1 }}
            className="rounded-3xl overflow-hidden border border-cobalt-400/45 studio-glass-elevated"
          >
            <div className="bg-cobalt-600 px-6 py-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-display font-extrabold text-white text-sm tracking-wider">
                <VolumeX className="w-5 h-5" /> BLUE ZONE SIGNAGE
              </span>
              <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-white/20 text-white">
                Silent Study
              </span>
            </div>
            <div className="p-7">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                QUIET / INDIVIDUAL STUDY
              </h3>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {['Silence', 'Concentration', 'Individual work', 'Minimal disturbance'].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-xl bg-cobalt-500/10 border border-cobalt-400/25 px-3.5 py-2.5 text-sm font-medium text-white"
                  >
                    <Check className="w-4 h-4 text-cobalt-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ opacity: focus === 'blue' ? 0.35 : 1, scale: focus === 'green' ? 1.02 : 1 }}
            className="rounded-3xl overflow-hidden border border-emerald-400/45 studio-glass-elevated"
          >
            <div className="bg-emerald-600 px-6 py-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-display font-extrabold text-white text-sm tracking-wider">
                <Users className="w-5 h-5" /> GREEN ZONE SIGNAGE
              </span>
              <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-white/20 text-white">
                Collaborative
              </span>
            </div>
            <div className="p-7">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                COLLABORATIVE / GROUP STUDY
              </h3>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {['Discussions', 'Teamwork', 'Group learning', 'Collaboration'].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-400/25 px-3.5 py-2.5 text-sm font-medium text-white"
                  >
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

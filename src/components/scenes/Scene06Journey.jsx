import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function Scene06Journey() {
  const [selected, setSelected] = useState(3)
  const steps = [
    { num: '01', title: 'Arrives to Study', desc: 'Enters study hall with solo or group goal.', opp: 'Orient students right at the entrance.' },
    { num: '02', title: 'Searches for Seat', desc: 'Scans tables to judge noise and space.', opp: 'Digital discovery via StudySpot LPU.' },
    { num: '03', title: 'Mixed Environments', desc: 'Different rooms have unlabelled noise levels.', opp: 'Separate Blue Quiet & Green Social zones.' },
    { num: '04', title: 'Friction & Confusion', desc: 'Unclear if talking is allowed or quiet is safe.', opp: 'Remove acoustic ambiguity immediately.' },
    { num: '05', title: 'Needs Visual Cues', desc: 'Needs clear entrance signs to pick the right zone.', opp: 'High-contrast colour-coded doorway signage.' },
  ]

  return (
    <div className="h-full w-full flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-10 overflow-y-auto">
      <div className="max-w-7xl w-full mx-auto">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-cobalt-400">
            06 • Conceptual User Journey
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-white">
            From Arrival to Clarity
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          {steps.map((s, idx) => (
            <motion.button
              key={s.num}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              onClick={() => setSelected(idx)}
              className={`text-left rounded-3xl p-5 border transition-all flex flex-col justify-between ${
                selected === idx
                  ? 'studio-glass-elevated border-cobalt-400 scale-[1.02]'
                  : 'studio-glass hover:border-white/25'
              }`}
            >
              <div>
                <span className="font-mono text-xs font-bold text-cobalt-400">STEP {s.num}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">{s.desc}</p>
              </div>
              <div className="mt-5 pt-3 border-t border-white/10 text-[11px] text-emerald-300 font-medium">
                Opportunity: {s.opp}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}

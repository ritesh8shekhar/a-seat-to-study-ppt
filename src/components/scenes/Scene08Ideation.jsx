import React from 'react'
import { motion } from 'framer-motion'
import { Award } from 'lucide-react'

export default function Scene08Ideation() {
  const techniques = [
    { name: 'Brainstorming', count: '12', desc: 'Wide exploration of spatial rules, signage & digital alerts.' },
    { name: 'Crazy 8s', count: '08', desc: 'Rapid sketches of doorway colour cues & floor layouts.' },
    { name: 'SCAMPER', count: '12', desc: 'Adapting existing halls via colour-coded zone separation.' },
  ]

  return (
    <div className="h-full w-full flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-10 overflow-y-auto">
      <div className="max-w-6xl w-full mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-cobalt-400">
              08 • Ideation &amp; Selection
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
              32 Ideas Converged into One Clear Solution
            </h2>
          </div>
          <span className="px-4 py-1.5 rounded-full studio-glass text-xs font-mono font-bold text-emerald-400">
            12 + 8 + 12 = 32 IDEAS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {techniques.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="studio-glass rounded-3xl p-6"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">{t.name}</span>
                <span className="font-display text-3xl font-extrabold text-cobalt-400">{t.count}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{t.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 studio-glass-elevated rounded-3xl p-7 border border-cobalt-400/35">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <Award className="w-4 h-4" /> Selected Concept
            </span>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-white">
              Colour-Coded Study-Space Zoning with Clear Entrance Signage
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Combines unmistakable Blue (Quiet) and Green (Collaborative) entrance signage with the
              StudySpot LPU digital guide.
            </p>
          </div>

          <div className="lg:col-span-4 studio-glass rounded-3xl p-7 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Internal Design Judgement
              </div>
              <div className="mt-2 font-display text-5xl font-extrabold text-white">
                4.70 <span className="text-xl text-slate-400">/ 5</span>
              </div>
            </div>
            <p className="mt-4 text-[11px] text-slate-400">
              Comparative team evaluation across clarity, feasibility &amp; student impact.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

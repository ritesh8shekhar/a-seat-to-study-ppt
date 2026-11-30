import React from 'react'
import { motion } from 'framer-motion'
import { Headphones, Users2, Sparkles } from 'lucide-react'
import { PROJECT_META } from '../../data/projectData'

export default function Scene02Vision() {
  return (
    <div className="h-full w-full flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-10 overflow-y-auto">
      <div className="max-w-6xl w-full mx-auto">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-cobalt-400">
            <Sparkles className="w-3.5 h-3.5" /> 02 • The Vision
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.12]">
            &ldquo;{PROJECT_META.visionQuote}&rdquo;
          </h2>
          <p className="mt-4 text-sm sm:text-lg text-slate-300 max-w-2xl">
            Students learn in two fundamentally different ways—yet traditional study rooms rarely
            separate them visually.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="studio-glass rounded-3xl p-8 border-t-2 border-t-cobalt-400"
          >
            <div className="w-12 h-12 rounded-2xl bg-cobalt-500/15 border border-cobalt-400/30 flex items-center justify-center text-cobalt-400 mb-5">
              <Headphones className="w-6 h-6" />
            </div>
            <div className="text-xs font-bold uppercase tracking-widest text-cobalt-400">
              Mode 01 • Blue Identity
            </div>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">
              Silence &amp; Deep Concentration
            </h3>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Protected individual reading wings and focus pods where acoustic calm allows deep
              revision and exam preparation without interruption.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="studio-glass rounded-3xl p-8 border-t-2 border-t-emerald-400"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 mb-5">
              <Users2 className="w-6 h-6" />
            </div>
            <div className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Mode 02 • Green Identity
            </div>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">
              Discussion &amp; Collaboration
            </h3>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Dedicated group tables and team rooms where peers can discuss projects freely
              without disturbing solo learners nearby.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

import React from 'react'
import { motion } from 'framer-motion'
import { Volume2, MessageSquareOff, HelpCircle } from 'lucide-react'

export default function Scene03Problem() {
  return (
    <div className="h-full w-full flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-10 overflow-y-auto">
      <div className="max-w-6xl w-full mx-auto">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-champagne-300">
            03 • The Problem We Identified
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-white">
            Unmarked Spaces Create Daily Friction
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.12 }}
            className="studio-glass rounded-3xl p-7"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full bg-cobalt-500/15 text-cobalt-300 text-xs font-bold">
                Solo Student Friction
              </span>
              <Volume2 className="w-5 h-5 text-rose-400" />
            </div>
            <h3 className="font-display text-2xl font-bold text-white">
              Concentrating While People Talk Nearby
            </h3>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Solo learners sit down expecting quiet focus, only to lose concentration when nearby
              peers start discussions in the same unmarked hall.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.22 }}
            className="studio-glass rounded-3xl p-7"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold">
                Group Study Friction
              </span>
              <MessageSquareOff className="w-5 h-5 text-champagne-300" />
            </div>
            <h3 className="font-display text-2xl font-bold text-white">
              Struggling to Find a Discussion Space
            </h3>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Groups struggle to find adjacent tables where speaking aloud is welcomed without
              feeling out of place or disturbing silent readers.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34 }}
          className="studio-glass-elevated rounded-2xl p-5 flex items-start gap-4 border-l-4 border-l-violet-400"
        >
          <HelpCircle className="w-6 h-6 text-violet-400 shrink-0 mt-0.5" />
          <p className="text-sm text-slate-200 leading-relaxed">
            <strong className="text-white">Core Root Cause:</strong> Without clear visual separation
            at study-room entrances and seating zones, students waste time searching and accidentally
            disrupt each other&apos;s learning modes.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

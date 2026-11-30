import React from 'react'
import { motion } from 'framer-motion'
import { Compass } from 'lucide-react'

export default function Scene07Definition() {
  return (
    <div className="h-full w-full flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-10 overflow-y-auto">
      <div className="max-w-6xl w-full mx-auto">
        <div className="mb-7">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-cobalt-400">
            07 • Problem Definition &amp; HMW
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
            Point of View &amp; Design Challenge
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-7">
          <div className="studio-glass rounded-3xl p-6 border-l-4 border-l-cobalt-400">
            <div className="text-xs font-bold uppercase tracking-wider text-cobalt-400 mb-2">
              Solo Studier POV
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              &ldquo;A student who prefers studying alone needs a quiet, comfortable and available
              place to concentrate because background conversations and searching for a suitable seat
              interrupt focus and waste study time.&rdquo;
            </p>
          </div>

          <div className="studio-glass rounded-3xl p-6 border-l-4 border-l-emerald-400">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
              Group Studier POV
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              &ldquo;A student who studies collaboratively needs a place where the group can sit
              together and discuss because adjacent discussion seats are hard to find while silent
              areas restrict conversation.&rdquo;
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="studio-glass-elevated rounded-3xl p-8 sm:p-10 text-center border border-violet-400/40"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-violet-300 mb-3">
            <Compass className="w-4 h-4" /> Selected How Might We
          </div>
          <blockquote className="font-display text-2xl sm:text-4xl font-extrabold text-white max-w-4xl mx-auto leading-snug">
            &ldquo;How might we help a student find the right kind of study space —{' '}
            <span className="text-cobalt-400">silent</span> or{' '}
            <span className="text-emerald-400">collaborative</span> — when they need it?&rdquo;
          </blockquote>
        </motion.div>
      </div>
    </div>
  )
}

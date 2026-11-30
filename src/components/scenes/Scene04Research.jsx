import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, Camera, MessageCircle } from 'lucide-react'
import { SURVEY_STATS, SURVEY_PHOTOS } from '../../data/projectData'

export default function Scene04Research() {
  const [activePhoto, setActivePhoto] = useState(0)

  return (
    <div className="h-full w-full flex flex-col justify-center px-8 sm:px-14 lg:px-20 py-8 overflow-y-auto">
      <div className="max-w-7xl w-full mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-cobalt-400">
              04 • Empathy &amp; CP2 Research Evidence
            </span>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-white">
              16-Response Survey &amp; Campus Field Conversations
            </h2>
          </div>
          <span className="px-3.5 py-1.5 rounded-full studio-glass text-xs font-semibold text-slate-200">
            <BarChart3 className="w-3.5 h-3.5 inline mr-1.5 text-cobalt-400" />
            CP2 Sample Size: <strong className="text-white">n = 16</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 studio-glass rounded-3xl p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3.5">
              {SURVEY_STATS.map((s, idx) => {
                const pct = (s.count / s.total) * 100
                const barCls =
                  s.color === 'emerald'
                    ? 'bg-emerald-400'
                    : s.color === 'violet'
                    ? 'bg-violet-400'
                    : s.color === 'champagne'
                    ? 'bg-champagne-300'
                    : 'bg-cobalt-400'
                return (
                  <div key={s.id} className="rounded-2xl bg-obsidian-950/80 border border-white/10 p-3.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
                      <span className="font-semibold text-white">{s.label}</span>
                      <span className="font-mono font-extrabold text-cobalt-300">
                        {s.count} / {s.total}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-obsidian-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, delay: 0.15 + idx * 0.1 }}
                        className={`h-full rounded-full ${barCls}`}
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] text-slate-400">{s.desc}</p>
                  </div>
                )
              })}
            </div>

            <div className="rounded-2xl bg-obsidian-950/90 border border-white/10 p-3.5 flex items-start gap-2.5 text-xs text-slate-300">
              <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                Complemented by direct conversations with solo and group students across campus
                library and hostel study spaces.
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 studio-glass rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <Camera className="w-4 h-4" /> Qualitative Field Observations
                </span>
              </div>

              <div className="rounded-2xl bg-obsidian-950/90 border border-white/10 p-6 space-y-4">
                <div className="text-base font-bold text-white">
                  {SURVEY_PHOTOS[activePhoto].title}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {SURVEY_PHOTOS[activePhoto].caption}
                </p>
                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  {SURVEY_PHOTOS.map((p, i) => (
                    <button
                      key={i}
                      onClick={() => setActivePhoto(i)}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                        activePhoto === i
                          ? 'bg-cobalt-600 text-white border-cobalt-400'
                          : 'bg-obsidian-900 text-slate-400 border-white/10'
                      }`}
                    >
                      Inquiry 0{i + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

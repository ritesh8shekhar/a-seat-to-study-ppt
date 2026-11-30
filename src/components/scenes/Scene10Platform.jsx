import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Volume2, Bell, QrCode, Search } from 'lucide-react'
import { PROTOTYPE_FEATURES } from '../../data/projectData'

export default function Scene10Platform() {
  const [selected, setSelected] = useState(PROTOTYPE_FEATURES[0])

  return (
    <div className="h-full w-full flex flex-col justify-center px-8 sm:px-14 lg:px-20 py-8 overflow-y-auto">
      <div className="max-w-7xl w-full mx-auto">
        <div className="mb-5">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-cobalt-400">
            10 • StudySpot LPU Digital Platform
          </span>
          <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-white">
            Complete Prototype Architecture
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 studio-glass-elevated rounded-3xl overflow-hidden flex flex-col">
            <div className="bg-obsidian-950 px-5 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2.5">
                <span className="font-display font-extrabold text-white">StudySpot LPU</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-slate-200 inline-flex items-center gap-1 text-[11px]">
                  <Volume2 className="w-3 h-3 text-cobalt-400" /> Read aloud
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white/10 text-white font-bold text-[11px]">
                  A / A+
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px]">
                <span className="px-2.5 py-0.5 rounded-full bg-cobalt-600 text-white font-bold">Student</span>
                <span className="text-slate-400">Staff</span>
                <span className="text-slate-400">Caretaker</span>
                <span className="text-slate-400">Entrance screen</span>
                <Bell className="w-3.5 h-3.5 text-slate-300 ml-1" />
              </div>
            </div>

            <div className="p-5 grid grid-cols-12 gap-4 flex-1">
              <div className="col-span-4 rounded-2xl bg-obsidian-950/90 border border-white/10 p-2.5 space-y-1">
                {PROTOTYPE_FEATURES.slice(0, 10).map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelected(f)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-medium truncate transition-colors ${
                      selected.id === f.id
                        ? 'bg-cobalt-600 text-white font-bold'
                        : 'text-slate-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {f.name}
                  </button>
                ))}
              </div>

              <div className="col-span-8 flex flex-col justify-between gap-3">
                <div className="rounded-2xl bg-obsidian-950/80 border border-white/10 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                    <span className="font-bold text-white">Hello, Priya 👋</span>
                    <span className="text-[11px] text-emerald-400 font-semibold">
                      • Library 71% full • 185 seats free
                    </span>
                  </div>

                  <div className="rounded-xl bg-obsidian-900 border border-white/10 px-3 py-2 flex items-center justify-between text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                      Try: table for 4 in the basement
                    </span>
                    <Search className="w-3.5 h-3.5 text-cobalt-400" />
                  </div>

                  <div className="grid grid-cols-12 gap-2.5">
                    <div className="col-span-7 rounded-xl bg-gradient-to-br from-cobalt-600 to-violet-600 p-3.5">
                      <div className="text-xs font-extrabold text-white">
                        Find your right seat, silent or social
                      </div>
                      <div className="mt-2.5 flex gap-1.5">
                        <span className="px-2 py-0.5 rounded bg-white text-obsidian-950 text-[10px] font-bold">
                          Find my spot
                        </span>
                        <span className="px-2 py-0.5 rounded bg-black/30 text-white text-[10px] font-semibold">
                          Ask StudySpot
                        </span>
                      </div>
                    </div>

                    <div className="col-span-5 rounded-xl bg-obsidian-900 border border-white/10 p-3 flex flex-col justify-between">
                      <div className="text-[11px] font-bold text-white flex items-center gap-1">
                        <QrCode className="w-3.5 h-3.5 text-cobalt-400" /> My seat pass
                      </div>
                      <span className="text-center py-1 rounded bg-cobalt-600 text-white text-[10px] font-bold">
                        Scan table QR
                      </span>
                    </div>
                  </div>
                </div>

                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl bg-obsidian-950/90 border border-cobalt-400/35 p-4"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-cobalt-400">
                    {selected.tag}
                  </span>
                  <div className="text-base font-display font-bold text-white mt-0.5">
                    {selected.name}
                  </div>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{selected.desc}</p>
                </motion.div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 studio-glass rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
                All 12 StudySpot LPU Modules
              </div>
              <div className="flex flex-wrap gap-2">
                {PROTOTYPE_FEATURES.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelected(f)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                      selected.id === f.id
                        ? 'bg-white text-obsidian-950 border-white font-bold'
                        : 'bg-obsidian-950/80 text-slate-300 border-white/10 hover:border-white/30'
                    }`}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 text-xs text-slate-400">
              Click any module pill above or in the sidebar preview to inspect its exact role in the
              prototype.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

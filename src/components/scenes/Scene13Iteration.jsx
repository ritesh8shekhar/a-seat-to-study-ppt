import React, { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'

export default function Scene13Iteration() {
  const [pos, setPos] = useState(50)

  return (
    <div className="h-full w-full flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-10 overflow-y-auto">
      <div className="max-w-6xl w-full mx-auto">
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-cobalt-400">
            13 • Prototype Iteration
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
            Before vs. After Entrance Signage Refinement
          </h2>
        </div>

        <div className="studio-glass-elevated rounded-3xl p-6">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-3">
            <span className="text-slate-400">← Rough v1 Concept</span>
            <span className="text-cobalt-400 inline-flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" /> Drag to Compare ({pos}%)
            </span>
            <span className="text-emerald-400">Refined v2 Signage →</span>
          </div>

          <div className="relative w-full h-64 rounded-2xl overflow-hidden border border-white/15 select-none">
            <div className="absolute inset-0 bg-obsidian-900 p-6 flex flex-col justify-center items-center text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3">
                Improved Signage • Version 2.0
              </span>
              <div className="grid grid-cols-2 gap-4 w-full max-w-2xl">
                <div className="rounded-2xl bg-cobalt-600/25 border-2 border-cobalt-400 p-4">
                  <div className="text-xs font-extrabold text-cobalt-300">BLUE ZONE</div>
                  <div className="font-display text-lg font-extrabold text-white mt-1">
                    QUIET / INDIVIDUAL STUDY
                  </div>
                </div>
                <div className="rounded-2xl bg-emerald-600/25 border-2 border-emerald-400 p-4">
                  <div className="text-xs font-extrabold text-emerald-300">GREEN ZONE</div>
                  <div className="font-display text-lg font-extrabold text-white mt-1">
                    COLLABORATIVE / GROUP STUDY
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
              className="absolute inset-0 bg-slate-900 p-6 flex flex-col justify-center items-center text-center border-r-2 border-white"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
                Initial Rough Concept • Version 1.0
              </span>
              <div className="max-w-md w-full rounded-2xl border border-dashed border-slate-600 bg-slate-800/70 p-5">
                <div className="text-lg font-semibold text-slate-300">General Study Hall</div>
                <div className="text-xs text-slate-400 mt-1">
                  Plain monochrome label • Unclear acoustic expectation
                </div>
              </div>
            </div>

            <input
              type="range"
              min={5}
              max={95}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

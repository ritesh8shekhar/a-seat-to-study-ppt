import React, { useState } from 'react'
import { ExternalLink, MessageCircleQuestion, RotateCcw } from 'lucide-react'
import { PROJECT_META } from '../../data/projectData'

export default function Scene16Closing({ onRestart }) {
  const [qa, setQa] = useState(false)

  return (
    <div className="h-full w-full flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-8 overflow-y-auto">
      <div className="max-w-6xl w-full mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7">
          <div className="studio-glass rounded-3xl p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
              Intended Benefits
            </div>
            <ul className="space-y-2 text-xs text-slate-200">
              <li>• Clear identification of quiet vs. social spaces</li>
              <li>• Reduced acoustic friction &amp; search time</li>
              <li>• Better visual orientation at entrances</li>
            </ul>
          </div>

          <div className="studio-glass rounded-3xl p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-champagne-300 mb-3">
              Current Scope &amp; Limitations
            </div>
            <ul className="space-y-2 text-xs text-slate-200">
              <li>• Prototype demonstration (not official LPU integration)</li>
              <li>• Simulated seat occupancy &amp; QR check-in</li>
              <li>• Exploratory student sample size</li>
            </ul>
          </div>

          <div className="studio-glass rounded-3xl p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-cobalt-400 mb-3">
              Future Roadmap
            </div>
            <ul className="space-y-2 text-xs text-slate-200">
              <li>• Physical Blue/Green entrance signage pilot</li>
              <li>• Larger-scale campus user evaluation</li>
              <li>• Institutional collaboration if approved</li>
            </ul>
          </div>
        </div>

        <div className="studio-glass-elevated rounded-3xl p-8 text-center border border-white/15">
          <div className="text-xs font-bold uppercase tracking-[0.25em] text-cobalt-400">
            {PROJECT_META.closingTagline}
          </div>
          <h2 className="mt-2 font-display text-4xl sm:text-6xl font-extrabold text-white">
            Thank You.
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-300">
            {PROJECT_META.code} – {PROJECT_META.appName} • {PROJECT_META.course} • Mentor:{' '}
            <strong className="text-white">{PROJECT_META.mentor}</strong>
          </p>
          <p className="mt-1 text-xs font-mono text-slate-400">
            Aadi Varkia (12514190) • Janvi (12515802) • Rishi Verma (12517205) • Sneha Kumari (12520090)
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={PROJECT_META.prototypeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-obsidian-950 font-extrabold text-xs"
            >
              <span>Open StudySpot LPU</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={() => setQa((q) => !q)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full studio-glass text-white font-bold text-xs border border-white/20"
            >
              <MessageCircleQuestion className="w-4 h-4 text-cobalt-400" />
              <span>Q&amp;A Floor Open</span>
            </button>
            <button
              onClick={onRestart}
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full studio-glass text-slate-300 text-xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restart Deck</span>
            </button>
          </div>

          {qa && (
            <div className="mt-4 text-xs text-emerald-300 font-medium">
              Floor open for evaluation questions from {PROJECT_META.mentor} &amp; review panel.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

import React from 'react'
import { ExternalLink, Sparkles } from 'lucide-react'
import { PROJECT_META } from '../../data/projectData'

export default function Scene15LiveDemo() {
  return (
    <div className="h-full w-full flex flex-col justify-center px-8 sm:px-14 lg:px-20 py-7 overflow-y-auto">
      <div className="max-w-7xl w-full mx-auto flex flex-col h-full max-h-[82vh]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-400">
              15 • Live Platform Demonstration
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              StudySpot LPU — Interactive Live Prototype
            </h2>
          </div>

          <a
            href={PROJECT_META.prototypeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-obsidian-950 font-extrabold text-xs hover:bg-cobalt-300 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open Live Website in New Tab</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex-1 rounded-3xl overflow-hidden border border-white/15 bg-white shadow-2xl min-h-[380px]">
          <iframe
            src={PROJECT_META.prototypeUrl}
            title="StudySpot LPU Live Prototype"
            className="w-full h-full border-0"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  )
}

import React, { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Maximize2,
  Minimize2,
  FileText,
  ExternalLink,
} from 'lucide-react'
import { PROJECT_META, SLIDES_META } from './data/projectData'

import Scene01Cover from './components/scenes/Scene01Cover'
import Scene02Vision from './components/scenes/Scene02Vision'
import Scene03Problem from './components/scenes/Scene03Problem'
import Scene04Research from './components/scenes/Scene04Research'
import Scene05Users from './components/scenes/Scene05Users'
import Scene06Journey from './components/scenes/Scene06Journey'
import Scene07Definition from './components/scenes/Scene07Definition'
import Scene08Ideation from './components/scenes/Scene08Ideation'
import Scene09Solution from './components/scenes/Scene09Solution'
import Scene10Platform from './components/scenes/Scene10Platform'
import Scene11StudentFeatures from './components/scenes/Scene11StudentFeatures'
import Scene12MultiRole from './components/scenes/Scene12MultiRole'
import Scene13Iteration from './components/scenes/Scene13Iteration'
import Scene14Feedback from './components/scenes/Scene14Feedback'
import Scene15LiveDemo from './components/scenes/Scene15LiveDemo'
import Scene16Closing from './components/scenes/Scene16Closing'

export default function App() {
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(1)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [notesOpen, setNotesOpen] = useState(false)
  const [isFs, setIsFs] = useState(false)

  const total = SLIDES_META.length

  const goTo = useCallback(
    (next) => {
      if (next < 0 || next >= total) return
      setDir(next >= idx ? 1 : -1)
      setIdx(next)
    },
    [idx, total]
  )

  const nextSlide = useCallback(() => goTo(idx + 1), [goTo, idx])
  const prevSlide = useCallback(() => goTo(idx - 1), [goTo, idx])

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen()
      else await document.exitFullscreen()
    } catch {}
  }

  useEffect(() => {
    const onFs = () => setIsFs(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target.tagName.toLowerCase()
      if (tag === 'input' || tag === 'textarea') return
      if (e.key === 'ArrowRight' || e.key === ' ') {
        if (tag !== 'button' && tag !== 'a') {
          e.preventDefault()
          nextSlide()
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        prevSlide()
      } else if (e.key === 'n' || e.key === 'N') {
        setNotesOpen((n) => !n)
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [nextSlide, prevSlide])

  const renderSlide = () => {
    switch (idx) {
      case 0: return <Scene01Cover onNext={nextSlide} />
      case 1: return <Scene02Vision />
      case 2: return <Scene03Problem />
      case 3: return <Scene04Research />
      case 4: return <Scene05Users />
      case 5: return <Scene06Journey />
      case 6: return <Scene07Definition />
      case 7: return <Scene08Ideation />
      case 8: return <Scene09Solution />
      case 9: return <Scene10Platform />
      case 10: return <Scene11StudentFeatures />
      case 11: return <Scene12MultiRole />
      case 12: return <Scene13Iteration />
      case 13: return <Scene14Feedback />
      case 14: return <Scene15LiveDemo />
      case 15: return <Scene16Closing onRestart={() => goTo(0)} />
      default: return <Scene01Cover onNext={nextSlide} />
    }
  }

  return (
    <div className="h-screen w-screen overflow-hidden bg-obsidian-950 text-white flex flex-col select-none">
      <div className="w-full h-[2px] bg-white/10">
        <motion.div
          className="h-full bg-gradient-to-r from-cobalt-400 via-violet-400 to-emerald-400"
          animate={{ width: `${((idx + 1) / total) * 100}%` }}
          transition={{ duration: 0.35 }}
        />
      </div>

      <header className="flex items-center justify-between px-6 sm:px-10 py-3 border-b border-white/10 bg-obsidian-950/90 backdrop-blur-md z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full studio-glass hover:border-white/25 text-xs font-semibold text-slate-200"
          >
            <Menu className="w-3.5 h-3.5 text-cobalt-400" />
            <span>Slides</span>
          </button>
          <span className="text-xs font-mono text-slate-400">
            {String(idx + 1).padStart(2, '0')} / {total}
          </span>
          <span className="hidden sm:inline text-xs font-semibold text-white">
            {SLIDES_META[idx]?.title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={PROJECT_META.prototypeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full studio-glass hover:border-white/25 text-xs font-semibold text-slate-200"
          >
            <span>StudySpot LPU</span>
            <ExternalLink className="w-3 h-3 text-emerald-400" />
          </a>

          <button
            onClick={() => setNotesOpen((n) => !n)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
              notesOpen
                ? 'bg-white text-obsidian-950 border-white'
                : 'studio-glass text-slate-300 border-white/10'
            }`}
            title="Speaker Notes (N)"
          >
            <FileText className="w-3.5 h-3.5 inline mr-1" />
            Notes
          </button>

          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-full studio-glass text-slate-300 hover:text-white"
            title="Fullscreen (F)"
          >
            {isFs ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </header>

      <main className="relative flex-1 overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={idx}
            custom={dir}
            initial={{ opacity: 0, x: dir > 0 ? 48 : -48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir > 0 ? -48 : 48 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>

        {notesOpen && (
          <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-40 max-w-2xl w-[90vw] studio-glass-elevated rounded-2xl px-5 py-3.5 text-xs sm:text-sm text-slate-200 shadow-2xl">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-cobalt-400 mb-1">
              <span>Speaker Notes • Slide {idx + 1}</span>
              <button onClick={() => setNotesOpen(false)}>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            {SLIDES_META[idx]?.notes}
          </div>
        )}
      </main>

      <footer className="flex items-center justify-between px-6 sm:px-10 py-3 border-t border-white/10 bg-obsidian-950/90 z-30">
        <button
          onClick={prevSlide}
          disabled={idx === 0}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full studio-glass disabled:opacity-30 text-xs font-semibold text-white"
        >
          <ChevronLeft className="w-4 h-4" /> Prev
        </button>

        <div className="hidden lg:flex items-center gap-1.5">
          {SLIDES_META.map((s, i) => (
            <button
              key={s.id}
              onClick={() => goTo(i)}
              title={`${s.id}. ${s.title}`}
              className={`h-1.5 rounded-full transition-all ${
                i === idx ? 'w-6 bg-white' : 'w-1.5 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          disabled={idx === total - 1}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-obsidian-950 disabled:opacity-30 text-xs font-extrabold"
        >
          Next <ChevronRight className="w-4 h-4" />
        </button>
      </footer>

      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex"
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="w-80 max-w-[85vw] h-full studio-glass-elevated border-r border-white/15 p-5 overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <span className="font-display font-bold text-sm text-white">Presentation Index</span>
              <button onClick={() => setDrawerOpen(false)}>
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>
            <div className="mt-3 space-y-1">
              {SLIDES_META.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => {
                    goTo(i)
                    setDrawerOpen(false)
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors ${
                    i === idx ? 'bg-white text-obsidian-950 font-bold' : 'text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <span className="font-mono opacity-60 mr-2">{String(s.id).padStart(2, '0')}</span>
                  {s.title}
                </button>
              ))}
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}

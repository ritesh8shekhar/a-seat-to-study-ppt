import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Users, CheckCircle2 } from 'lucide-react'

export default function Scene05Users() {
  const personas = [
    {
      tag: 'Composite Persona A',
      title: 'Quiet-Focused Solo Studier',
      icon: BookOpen,
      accent: 'cobalt',
      quote: 'Needs a predictable, quiet desk where background chatter will not break concentration.',
      needs: ['Peaceful environment', 'Individual concentration', 'Comfortable seating', 'Minimal interruptions'],
    },
    {
      tag: 'Composite Persona B',
      title: 'Collaborative Group Studier',
      icon: Users,
      accent: 'emerald',
      quote: 'Needs adjacent seating with peers where active discussion and teamwork are encouraged.',
      needs: ['Space for group discussion', 'Ability to sit together', 'Teamwork', 'Shared learning'],
    },
  ]

  return (
    <div className="h-full w-full flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-10 overflow-y-auto">
      <div className="max-w-6xl w-full mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-cobalt-400">
              05 • Understanding Our Users
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-white">
              Two Distinct Student Profiles
            </h2>
          </div>
          <span className="text-xs text-slate-400">
            Composite profiles synthesized from field research
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {personas.map((p, idx) => {
            const Icon = p.icon
            const isBlue = p.accent === 'cobalt'
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + idx * 0.12 }}
                className={`studio-glass rounded-3xl p-8 border-t-2 ${
                  isBlue ? 'border-t-cobalt-400' : 'border-t-emerald-400'
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                      isBlue ? 'bg-cobalt-500/15 text-cobalt-300' : 'bg-emerald-500/15 text-emerald-300'
                    }`}
                  >
                    {p.tag}
                  </span>
                  <Icon className={`w-6 h-6 ${isBlue ? 'text-cobalt-400' : 'text-emerald-400'}`} />
                </div>

                <h3 className="font-display text-2xl font-bold text-white">{p.title}</h3>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{p.quote}</p>

                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  {p.needs.map((n) => (
                    <div
                      key={n}
                      className="flex items-center gap-2 rounded-xl bg-obsidian-950/80 border border-white/10 px-3.5 py-2.5 text-xs font-medium text-slate-100"
                    >
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isBlue ? 'text-cobalt-400' : 'text-emerald-400'
                        }`}
                      />
                      <span>{n}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

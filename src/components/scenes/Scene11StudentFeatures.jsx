import React, { useState } from 'react'
import { PROTOTYPE_FEATURES } from '../../data/projectData'

export default function Scene11StudentFeatures() {
  const [active, setActive] = useState('home')
  const [qrCheckedIn, setQrCheckedIn] = useState(false)
  const [spotType, setSpotType] = useState('all')
  const [squadJoined, setSquadJoined] = useState(false)
  const [alertOn, setAlertOn] = useState(true)
  const [largeText, setLargeText] = useState(false)

  return (
    <div className="h-full w-full flex flex-col justify-center px-8 sm:px-14 lg:px-20 py-8 overflow-y-auto">
      <div className="max-w-7xl w-full mx-auto">
        <div className="mb-5">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-cobalt-400">
            11 • Interactive Feature Sandbox
          </span>
          <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-white">
            Test Every StudySpot LPU Student Feature Live
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 grid grid-cols-2 gap-2">
            {PROTOTYPE_FEATURES.map((f, idx) => (
              <button
                key={f.id}
                onClick={() => setActive(f.id)}
                className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold transition-all ${
                  active === f.id
                    ? 'bg-white text-obsidian-950 border-white font-bold shadow'
                    : 'studio-glass text-slate-300 hover:border-white/25'
                }`}
              >
                <span className="font-mono opacity-60 mr-1.5">{String(idx + 1).padStart(2, '0')}</span>
                {f.name}
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 studio-glass-elevated rounded-3xl p-7 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 pb-3 mb-4 border-b border-white/10">
                Live Interactive Preview • {PROTOTYPE_FEATURES.find((x) => x.id === active)?.name}
              </div>

              {active === 'seat' && (
                <div className="space-y-4">
                  <div className="text-lg font-bold text-white">
                    {qrCheckedIn ? 'Checked In: Blue Quiet Wing • Table B-14' : 'My Seat Pass: No seat yet'}
                  </div>
                  <p className="text-xs text-slate-300">
                    Scan the QR sticker on any study table to check in or release your seat.
                  </p>
                  <button
                    onClick={() => setQrCheckedIn((c) => !c)}
                    className={`px-5 py-2.5 rounded-xl font-bold text-xs ${
                      qrCheckedIn ? 'bg-rose-500 text-white' : 'bg-cobalt-500 text-white'
                    }`}
                  >
                    {qrCheckedIn ? 'Release Seat (Demo)' : 'Scan Table QR (Demo)'}
                  </button>
                </div>
              )}

              {active === 'find' && (
                <div className="space-y-3">
                  <div className="flex gap-2">
                    {['all', 'quiet', 'group'].map((t) => (
                      <button
                        key={t}
                        onClick={() => setSpotType(t)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold uppercase ${
                          spotType === t ? 'bg-white text-obsidian-950' : 'bg-obsidian-950 text-slate-300'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  {[
                    { name: 'Blue Wing A — Silent Reading Carrels', type: 'quiet', tag: 'Blue Quiet Zone' },
                    { name: 'Green Commons 01 — 6-Seat Project Tables', type: 'group', tag: 'Green Group Zone' },
                  ]
                    .filter((x) => spotType === 'all' || x.type === spotType)
                    .map((item) => (
                      <div
                        key={item.name}
                        className="rounded-xl bg-obsidian-950/90 border border-white/10 p-3.5 flex items-center justify-between text-xs"
                      >
                        <span className="font-bold text-white">{item.name}</span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-bold ${
                            item.type === 'quiet'
                              ? 'bg-cobalt-500/20 text-cobalt-300'
                              : 'bg-emerald-500/20 text-emerald-300'
                          }`}
                        >
                          {item.tag}
                        </span>
                      </div>
                    ))}
                </div>
              )}

              {active === 'squad' && (
                <div className="space-y-4">
                  <div className="text-base font-bold text-white">
                    INT335 Design Thinking Sprint Squad (Green Collaborative Zone)
                  </div>
                  <p className="text-xs text-slate-300">
                    Members: Aadi Varkia, Janvi, Rishi Verma, Sneha Kumari
                  </p>
                  <button
                    onClick={() => setSquadJoined((s) => !s)}
                    className="px-4 py-2 rounded-xl bg-emerald-500 text-obsidian-950 font-bold text-xs"
                  >
                    {squadJoined ? 'Joined Study Squad ✓' : 'Join Study Squad'}
                  </button>
                </div>
              )}

              {active === 'alerts' && (
                <div className="flex items-center justify-between rounded-2xl bg-obsidian-950/85 border border-white/10 p-4">
                  <span className="text-xs sm:text-sm text-white font-semibold">
                    Notify me when Blue Quiet Wing seats open up
                  </span>
                  <button
                    onClick={() => setAlertOn((a) => !a)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold ${
                      alertOn ? 'bg-cobalt-500 text-white' : 'bg-obsidian-800 text-slate-400'
                    }`}
                  >
                    {alertOn ? 'Alerts Enabled' : 'Alerts Off'}
                  </button>
                </div>
              )}

              {active === 'a11y' && (
                <div className="space-y-3">
                  <button
                    onClick={() => setLargeText((l) => !l)}
                    className="px-4 py-2 rounded-xl bg-violet-500 text-white text-xs font-bold"
                  >
                    Toggle A / A+ Text Size
                  </button>
                  <p className={largeText ? 'text-base font-semibold text-white' : 'text-xs text-slate-300'}>
                    StudySpot LPU includes top-bar Read Aloud synthesis and A / A+ typography scaling
                    for effortless readability.
                  </p>
                </div>
              )}

              {!['seat', 'find', 'squad', 'alerts', 'a11y'].includes(active) && (
                <div className="space-y-2">
                  <div className="text-lg font-bold text-white">
                    {PROTOTYPE_FEATURES.find((x) => x.id === active)?.name}
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {PROTOTYPE_FEATURES.find((x) => x.id === active)?.desc}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 pt-3 border-t border-white/10 text-[11px] text-slate-400">
              Interactive prototype module demonstration • All 12 StudySpot LPU features covered
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

import React from 'react'

export default function Scene14Feedback() {
  const steps = [
    { num: '01', title: 'Initial Concept Review', sub: 'Approx. 10–15 Students', desc: 'Reviewed the initial zoning concept and shared qualitative feedback.' },
    { num: '02', title: 'Positive Validation', sub: 'Qualitative Response', desc: 'Students confirmed colour-coded zoning would reduce daily study confusion.' },
    { num: '03', title: 'Signage Refinement', sub: 'Visual Upgrade', desc: 'Sharpened Blue vs. Green colour distinction and doorway readability.' },
    { num: '04', title: 'Follow-Up Re-Test', sub: 'At Least 2 Users', desc: 'Re-tested refined signage with positive clarity feedback.' },
  ]

  return (
    <div className="h-full w-full flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-10 overflow-y-auto">
      <div className="max-w-6xl w-full mx-auto">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-cobalt-400">
            14 • User Testing &amp; Feedback
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
            Qualitative Review &amp; Iterative Refinement
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s) => (
            <div key={s.num} className="studio-glass rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs font-bold text-emerald-400">{s.num}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">{s.title}</h3>
                <div className="mt-1 text-xs font-semibold text-cobalt-300">{s.sub}</div>
                <p className="mt-3 text-xs text-slate-300 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-slate-400">
          Qualitative student review observations are presented separately from our 16-response CP2
          survey metrics.
        </p>
      </div>
    </div>
  )
}

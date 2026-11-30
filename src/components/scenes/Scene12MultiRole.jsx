import React, { useState } from 'react'
import { GraduationCap, ClipboardCheck, Wrench, MonitorPlay, Check } from 'lucide-react'

const ROLES = [
  {
    id: 'student',
    label: 'Student',
    icon: GraduationCap,
    title: 'Discover Spaces, Scan Table QR & Join Squads',
    points: ['Ask StudySpot natural-language search', 'Filter Blue Quiet vs. Green Group zones', 'My Seat Pass QR check-in & seat alerts', 'Read Aloud & A / A+ accessibility'],
  },
  {
    id: 'staff',
    label: 'Staff',
    icon: ClipboardCheck,
    title: 'Zone Oversight, Room Requests & Help Tables',
    points: ['Review student room & group requests', 'Publish quiet-zone announcements', 'Monitor Help Table queries & feedback', 'Balance quiet vs. group capacity'],
  },
  {
    id: 'caretaker',
    label: 'Caretaker',
    icon: Wrench,
    title: 'Signage Maintenance & Issue Resolution',
    points: ['Track damaged Blue/Green entrance signs', 'Resolve power-outlet or seating tickets', 'Prioritize high-urgency maintenance tasks', 'Maintain clear acoustic zone markers'],
  },
  {
    id: 'entrance',
    label: 'Entrance Screen',
    icon: MonitorPlay,
    title: 'Full-Screen Doorway Colour Signage',
    points: ['High-contrast Blue (Quiet) & Green (Group) boards', 'Instant acoustic etiquette reminders at entry', 'Large typography readable from a distance', 'QR code to launch StudySpot LPU'],
  },
]

export default function Scene12MultiRole() {
  const [roleId, setRoleId] = useState('student')
  const current = ROLES.find((r) => r.id === roleId) || ROLES[0]
  const Icon = current.icon

  return (
    <div className="h-full w-full flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-10 overflow-y-auto">
      <div className="max-w-6xl w-full mx-auto">
        <div className="mb-7">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-cobalt-400">
            12 • Multi-Role Experience
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
            Four Tailored Interface Modes
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {ROLES.map((r) => {
            const RIcon = r.icon
            return (
              <button
                key={r.id}
                onClick={() => setRoleId(r.id)}
                className={`p-4 rounded-2xl border flex items-center gap-3 text-xs sm:text-sm font-bold transition-all ${
                  roleId === r.id
                    ? 'bg-white text-obsidian-950 border-white shadow-lg'
                    : 'studio-glass text-slate-300 hover:border-white/25'
                }`}
              >
                <RIcon className="w-4 h-4 shrink-0" />
                <span>{r.label}</span>
              </button>
            )
          })}
        </div>

        <div className="studio-glass-elevated rounded-3xl p-8">
          <div className="flex items-center gap-3 mb-4">
            <Icon className="w-6 h-6 text-cobalt-400" />
            <h3 className="font-display text-2xl font-bold text-white">{current.title}</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
            {current.points.map((pt) => (
              <div
                key={pt}
                className="flex items-center gap-2.5 rounded-xl bg-obsidian-950/85 border border-white/10 px-4 py-3 text-xs sm:text-sm text-slate-200"
              >
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{pt}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-slate-400">
            Prototype role demonstrations illustrating end-to-end usability across stakeholders.
          </p>
        </div>
      </div>
    </div>
  )
}

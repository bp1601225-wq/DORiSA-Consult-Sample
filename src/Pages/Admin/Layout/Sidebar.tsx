
import {
  LayoutDashboard,
  Mic2,
  CalendarDays,
  Quote,
  Settings,
  Mic,
} from 'lucide-react'
import { NavLink } from 'react-router'

// Sidebar navigation structure
const navigation = [
  {
    section: 'DASHBOARD',
    items: [
      { label: 'Overview', to: '/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    section: 'MANAGEMENT',
    items: [
      { label: 'Sessions', to: '/admin-sessions', icon: Mic2 },
      { label: 'Events', to: '/admin-events', icon: CalendarDays },
      {
        label: 'Daily Quotes',
        to: '/admin-daily',
        icon: Quote,
      },
    ],
  },

   {
    section: 'SPEAKERS',
    items: [
      { label: 'Speakers and Profiles', to: '/speaker-profiles', icon: Mic },
    ],
  },



  {
    section: 'SYSTEM',
    items: [
      { label: 'Settings', to: '/admin/settings', icon: Settings },
    ],
  },
]

export default function AdminSidebar({
  onNavigate,
}: {
  onNavigate: () => void
}) {
  return (
    <>
      {navigation.map((group) => (
        <div key={group.section}>
          <div className="mb-3 flex items-center gap-2 px-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d69b38]" />
            <p className="text-[9px] font-bold tracking-[0.17em] text-slate-400">
              {group.section}
            </p>
          </div>

          <div className="space-y-1">
            {group.items.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `group relative flex items-center gap-3 rounded-lg border-l-[3px] px-3 py-3 text-[11px] font-semibold transition-all duration-200 ${
                      isActive
                        ? 'border-l-[#d69b38] text-[#d69b38]'
                        : 'border-l-transparent text-slate-300 hover:border-l-[#d69b38]/50 hover:bg-white/[0.05] hover:text-[#e4b45f]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-all duration-200 ${
                          isActive
                            ? 'text-[#d69b38]'
                            : 'text-slate-400 group-hover:bg-[#d69b38]/15 group-hover:text-[#d69b38]'
                        }`}
                      >
                        <Icon size={16} strokeWidth={1.9} />
                      </span>
                      <span className="flex-1">{item.label}</span>
                    </>
                  )}
                </NavLink>
              )
            })}
          </div>
        </div>
      ))}
    </>
  )
}

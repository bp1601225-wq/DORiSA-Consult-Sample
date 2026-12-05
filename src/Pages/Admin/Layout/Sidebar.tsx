
      import { useState } from 'react'

      import { NavLink, useLocation } from 'react-router'
      import { navigationLinks } from './SideLinks'
import { ChevronDown } from 'lucide-react'

    

      export default function AdminSidebar({
      onNavigate,
      }: {
      onNavigate: () => void
      }) {
      const location = useLocation()
      const [expanded, setExpanded] = useState<string[]>([])

      const toggleExpand = (label: string) => {
      setExpanded((prev) =>
      prev.includes(label)
      ? prev.filter((item) => item !== label)
      : [...prev, label]
      )
      }

      return (
      <>
      {navigationLinks.map((group) => (
      <div key={group.section} className="mb-6">
      <div className="mb-3 flex items-center gap-2 px-3">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
      <p className="text-[9px] font-bold tracking-[0.17em] text-slate-400">
      {group.section}
      </p>
      </div>

      <div className="space-y-1">
      {group.items.map((item) => {
      const Icon = item.icon
      const hasChildren = !!item.children?.length

      const isChildActive = item.children?.some(
      (child) => location.pathname === child.to
      )

      const isActive =
      location.pathname === item.to ||
      location.pathname.startsWith(`${item.to}/`) ||
      !!isChildActive

      const isExpanded =
      expanded.includes(item.label) || !!isChildActive

      return (
      <div key={item.to}>
      {hasChildren ? (
        <button
          type="button"
          onClick={() => toggleExpand(item.label)}
          className={`group flex w-full items-center gap-3 rounded-lg border-l-[3px] px-3 py-3 text-left text-[11px] font-semibold transition-all duration-200 ${
            isActive
              ? 'border-l-amber-500 text-amber-500'
              : 'border-l-transparent text-slate-300 hover:border-l-amber-500/50 hover:bg-white/[0.05] hover:text-amber-400'
          }`}
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md">
            <Icon size={16} strokeWidth={1.9} />
          </span>

          <span className="flex-1">{item.label}</span>

          <ChevronDown
            size={14}
            className={`transition-transform duration-200 ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
        </button>
      ) : (
        <NavLink
          to={item.to}
          onClick={onNavigate}
          className={({ isActive }) =>
            `group flex items-center gap-3 rounded-lg border-l-[3px] px-3 py-3 text-[11px] font-semibold transition-all duration-200 ${
              isActive
                ? 'border-l-amber-500 text-amber-500'
                : 'border-l-transparent text-slate-300 hover:border-l-amber-500/50 hover:bg-white/[0.05] hover:text-amber-400'
            }`
          }
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md">
            <Icon size={16} strokeWidth={1.9} />
          </span>
          <span className="flex-1">{item.label}</span>
        </NavLink>
      )}

      {hasChildren && isExpanded && (
        <div className="ml-[27px] mt-1 space-y-1 border-l border-white/10 pl-5">
          {item.children!.map((child) => (
            <NavLink
              key={child.to}
              to={child.to}
              onClick={onNavigate}
              end
              className={({ isActive }) =>
                `block rounded-md px-3 py-2.5 text-[11px] font-medium transition-colors ${
                  isActive
                    ? 'bg-amber-500/10 text-amber-500'
                    : 'text-slate-400 hover:bg-white/[0.05] hover:text-amber-400'
                }`
              }
            >
              {child.label}
            </NavLink>
          ))}
        </div>
      )}
      </div>
      )
      })}
      </div>
      </div>
      ))}
      </>
      )
      }

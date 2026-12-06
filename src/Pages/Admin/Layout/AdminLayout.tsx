
import { useState } from 'react'
import {
  Menu,
  X,
  Bell,
  ChevronDown,
  LogOut,
  Search,
  ArrowUpRight,
} from 'lucide-react'
import { Link,  Outlet } from 'react-router'
import Adminsidebar from './Sidebar'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { authClient } from '../../../lib/auth-client'

export default function AdminLayout() {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [signingOut, setSigningOut] = useState(false)

  const handleSignOut = async () => {
    setSigningOut(true)

    try {
      const { error } = await authClient.signOut()

      if (error) {
        toast.error(error.message)
        return
      }

      navigate('/admin-login', { replace: true })
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Unable to sign out.',
      )
    } finally {
      setSigningOut(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">    
    

      {/* Mobile overlay */}
      {sidebarOpen && (
        <button
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#101a30]/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[255px] flex-col bg-[#101a30] text-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand */}
        <div className="flex h-[38px] items-center justify-between border-b border-white/10 px-6">
     

          <button
            onClick={() => setSidebarOpen(false)}
            className="text-slate-400 hover:text-white lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Workspace identity */}

        {/* Navigation */}
        <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-8">
          <Adminsidebar onNavigate={() => setSidebarOpen(false)} />
        </nav>

        {/* Sidebar bottom */}
        <div className="border-t border-white/10 p-4">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-3 text-[11px] font-medium text-slate-400 transition-colors hover:text-white"
          >
            <ArrowUpRight size={16} />
            View Website
          </Link>

          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            className="flex w-full items-center gap-3 px-3 py-3 text-[11px] font-medium text-slate-400 transition-colors hover:text-amber-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogOut size={16} />
            {signingOut ? 'Signing out...' : 'Sign Out'}
          </button>
        </div>
      </aside>

      {/* Main workspace */}
      <div className="min-h-screen lg:pl-[255px]">

        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-[78px] items-center justify-between border-b border-slate-200/80 bg-white px-5 backdrop-blur-md sm:px-8 lg:px-10">

          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-[#14213e] lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>

            <div className="hidden items-center gap-2 text-[11px] text-slate-400 sm:flex">
              <span>Administration</span>
              <span>/</span>
              <span className="font-semibold text-[#14213e]">Workspace</span>
            </div>

            <span className="text-sm font-semibold text-[#14213e] sm:hidden">
              DORiSA Admin
            </span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            {/* Search */}
            <button
              aria-label="Search"
              className="text-slate-400 transition-colors hover:text-amber-600"
            >
              <Search size={19} />
            </button>

            {/* Notifications */}
            <button
              aria-label="Notifications"
              className="relative text-slate-400 transition-colors hover:text-amber-600"
            >
              <Bell size={19} />
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-amber-600 ring-2 ring-white" />
            </button>

            <div className="h-7 w-px bg-slate-200" />

            {/* Admin profile */}
            <button className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center bg-[#14213e] text-xs font-semibold text-white">
                DA
              </div>

              <div className="hidden text-left sm:block">
                <p className="text-[11px] font-semibold text-[#14213e]">
                  Administrator
                </p>
                <p className="mt-0.5 text-[10px] text-slate-400">
                  DORiSA Consult
                </p>
              </div>

              <ChevronDown size={14} className="hidden text-slate-400 sm:block" />
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="mx-auto w-full max-w-[1600px] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
          <Outlet />
        </main>

      </div>
    </div>
  )
}

"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Crosshair, ScrollText, Settings, Menu, Zap, X } from "lucide-react"
import { useState, useEffect } from "react"

const NAV_ITEMS = [
  { name: "Grid Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Attacking Simulation", href: "/attacks", icon: Crosshair },
  { name: "Security Logs", href: "/logs", icon: ScrollText },
]

export function Sidebar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // Close on escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileOpen(false) }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [])

  const sidebarContent = (
    <>
      <div className="p-5 lg:p-6">
        <Link href="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
          <div className="bg-gradient-to-br from-primary/10 to-primary/30 p-2 rounded-xl border border-primary/20 shadow-sm">
            <Zap className="w-5 h-5 lg:w-6 lg:h-6 text-primary" />
          </div>
          <span className="text-lg lg:text-xl font-extrabold tracking-tight text-slate-100">Lumen <span className="text-primary text-[10px] lg:text-xs tracking-widest uppercase block font-bold mt-0.5">Grid Security</span></span>
        </Link>
      </div>
      
      <nav className="flex-1 px-3 lg:px-4 space-y-1 mt-2 lg:mt-4">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 lg:px-4 py-2.5 lg:py-3 rounded-xl transition-all duration-200 text-sm font-bold ${
                isActive 
                ? 'bg-gradient-to-r from-primary/10 to-transparent text-primary shadow-[inset_2px_0_0_0_#FF5722] border border-primary/10' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? 'text-primary' : 'text-slate-500 group-hover:text-slate-300'}`} />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-3 lg:p-4 mt-auto">
        <Link
          href="/settings"
          onClick={() => setMobileOpen(false)}
          className={`flex items-center gap-3 px-3 lg:px-4 py-2.5 lg:py-3 rounded-xl transition-all text-sm font-bold ${
            pathname === '/settings' 
            ? 'bg-gradient-to-r from-primary/10 to-transparent text-primary shadow-[inset_2px_0_0_0_#FF5722] border border-primary/10' 
            : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Settings className="w-5 h-5" />
          System Settings
        </Link>
      </div>
    </>
  )

  return (
    <>
      {/* Mobile Hamburger Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2.5 bg-[#1A1C23] text-slate-200 border border-white/10 rounded-xl shadow-md hover:bg-white/5 transition-colors"
        aria-label="Open navigation menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar (Slide-over) */}
      <aside className={`lg:hidden fixed top-0 left-0 h-screen w-[280px] bg-[#0F1115]/90 backdrop-blur-xl border-r border-white/5 flex flex-col z-50 transform transition-transform duration-300 ease-out shadow-[4px_0_24px_rgba(0,0,0,0.5)] ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-5 right-4 p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/5 transition-colors"
          aria-label="Close navigation menu"
        >
          <X className="w-5 h-5" />
        </button>
        {sidebarContent}
      </aside>

      {/* Desktop Sidebar (Always visible) */}
      <aside className="hidden lg:flex w-64 h-screen bg-[#0F1115]/60 backdrop-blur-2xl border-r border-white/5 shadow-[4px_0_24px_rgba(0,0,0,0.2)] flex-col flex-shrink-0 z-20 transition-all duration-300">
        {sidebarContent}
      </aside>
    </>
  )
}

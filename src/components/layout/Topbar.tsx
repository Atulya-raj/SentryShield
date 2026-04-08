"use client"
import { Bell, Search } from "lucide-react"
import { useAppStore } from "@/store/useAppStore"
import { Button } from "@/components/ui/button"

export function Topbar() {
  const { unreadAlerts, setNotificationPanelOpen, userName } = useAppStore()

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Good Morning"
    if (hour < 17) return "Good Afternoon"
    if (hour < 21) return "Good Evening"
    return "Good Night"
  }

  return (
    <header className="h-16 lg:h-20 bg-[#0F1115]/80 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-4 pl-14 lg:pl-8 lg:px-8 z-10 sticky top-0 shadow-sm">
      <div className="flex items-center gap-4">
        <h1 className="text-base sm:text-lg lg:text-2xl font-semibold text-[#E0E0E0] tracking-tight">
          {getGreeting()}, <span className="hidden sm:inline">{userName}</span>
        </h1>
      </div>

      <div className="flex items-center gap-3 sm:gap-6">
        <div className="relative hidden md:block">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search zones, people..." 
            className="pl-10 pr-4 py-2 bg-[#1A1C23] border border-white/10 rounded-full text-sm w-48 lg:w-64 focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-200 placeholder:text-slate-500 transition-all"
          />
        </div>
        
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative text-slate-500 hover:text-primary hover:bg-primary/5 rounded-full"
          onClick={() => setNotificationPanelOpen(true)}
        >
          <Bell className="w-5 h-5 lg:w-6 lg:h-6" />
          {unreadAlerts > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 border-2 border-[#0F1115] rounded-full shadow-[0_0_6px_rgba(239,68,68,0.8)]"></span>
          )}
        </Button>
      </div>
    </header>
  )
}

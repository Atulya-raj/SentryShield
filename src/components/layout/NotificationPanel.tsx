"use client"
import { useAppStore } from "@/store/useAppStore"
import { MOCK_ALERTS } from "@/lib/mock-data"
import { X, ShieldAlert, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function NotificationPanel() {
  const { notificationPanelOpen, setNotificationPanelOpen, unreadAlerts, setUnreadAlerts } = useAppStore()

  if (!notificationPanelOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity"
        onClick={() => setNotificationPanelOpen(false)}
      />
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-[360px] sm:max-w-sm lg:w-96 bg-[#15171C]/95 backdrop-blur-2xl border-l border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] z-50 flex flex-col transform transition-transform duration-300">
        <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[#E0E0E0]">Notifications</h2>
            <p className="text-sm text-slate-500">{unreadAlerts} unread alerts</p>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setNotificationPanelOpen(false)} className="text-slate-400 hover:text-white hover:bg-white/5">
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3">
          {MOCK_ALERTS.map(alert => (
            <div key={alert.id} className={cn(
              "p-3 sm:p-4 rounded-2xl border",
              alert.severity === 'critical' ? "border-red-500/30 bg-red-500/10" : 
              alert.severity === 'warning' ? "border-[#FF5722]/30 bg-[#FF5722]/10" : 
              "border-white/5 bg-white/5"
            )}>
              <div className="flex items-start gap-3">
                <div className={cn(
                  "p-2 rounded-full shrink-0",
                  alert.severity === 'critical' ? "bg-red-500/20 text-red-400" :
                  alert.severity === 'warning' ? "bg-[#FF5722]/20 text-[#FF5722]" :
                  "bg-blue-500/20 text-blue-400"
                )}>
                  {alert.severity === 'critical' ? <ShieldAlert className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-medium text-[#E0E0E0] truncate">{alert.alertType}</h4>
                  <p className="text-xs text-slate-500 mt-1">
                    {alert.personName ? `${alert.personName} in ${alert.zoneName}` : alert.zoneName}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-slate-600 mt-2 font-medium">
                    {new Date(alert.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="p-3 sm:p-4 border-t border-white/10">
          <Button className="w-full text-[#FF5722] border-white/10 hover:bg-white/5 hover:text-[#FF8A65]" variant="outline" onClick={() => setUnreadAlerts(0)}>
            Mark all as read
          </Button>
        </div>
      </div>
    </>
  )
}

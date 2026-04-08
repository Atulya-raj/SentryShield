"use client"
import { MOCK_SECURITY_SCORE, MOCK_EVENTS, MOCK_ALERTS } from "@/lib/mock-data"
import Link from "next/link"
import { useAppStore } from "@/store/useAppStore"
import { Shield, Activity, Users, AlertTriangle, Zap, Cpu, HardDrive, Router, Wifi, CheckCircle2, XCircle, Clock, Search, ChevronUp } from "lucide-react"
import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog"
import { Hardware } from "@/types"

export default function DashboardPage() {
  const { hardware, addHardware, updateHardware, deleteHardware } = useAppStore()
  const [activeTab, setActiveTab] = useState<'infrastructure' | 'logs'>('infrastructure')
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedHardware, setSelectedHardware] = useState<Hardware | null>(null)
  
  // Managing Add & Edit
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)

  // Layout State
  const [isTopStatsCollapsed, setIsTopStatsCollapsed] = useState(false)
  
  // Form State
  const [formData, setFormData] = useState<Partial<Hardware>>({
    name: "", type: "Gateway", location: "", ipAddress: "", macAddress: ""
  })
  const [isAuthenticating, setIsAuthenticating] = useState(false)

  // Fetch Hardware from Supabase DB on Component Mount
  useEffect(() => {
    useAppStore.getState().fetchHardware()
  }, [])

  const filteredHardware = hardware.filter(h => 
    h.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    h.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Dynamic Security Score Calculation
  const calculateSystemScore = () => {
    let score = 100;
    let breaches = 0;
    
    hardware.forEach(h => {
      if (h.status === 'breach') {
        score -= 25;
        breaches++;
      }
      else if (h.status === 'warning') score -= 10;
      else if (h.status === 'offline') score -= 5;
    });
    
    score = Math.max(0, score);
    
    let statusLabel = 'OPTIMAL';
    let statusColor = 'text-emerald-500 drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]';
    let barColor = 'bg-emerald-500 shadow-[0_0_10px_#10B981]';
    let trend = '+2.1%';
    let trendColor = 'bg-emerald-500/10 text-emerald-500 border-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.2)]';
    
    if (score < 50 || breaches > 0) {
      statusLabel = 'CRITICAL COMPROMISE';
      statusColor = 'text-red-500 drop-shadow-[0_0_5px_rgba(239,68,68,0.5)]';
      barColor = 'bg-red-500 shadow-[0_0_10px_#EF4444]';
      trend = '-15.4%';
      trendColor = 'bg-red-500/10 text-red-500 border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]';
    } else if (score < 90) {
      statusLabel = 'ELEVATED RISK';
      statusColor = 'text-[#FF5722] drop-shadow-[0_0_5px_rgba(255,87,34,0.5)]';
      barColor = 'bg-[#FF5722] shadow-[0_0_10px_#FF5722]';
      trend = '-4.2%';
      trendColor = 'bg-[#FF5722]/10 text-[#FF5722] border-[#FF5722]/50 shadow-[0_0_10px_rgba(255,87,34,0.3)]';
    } else {
      barColor = 'bg-[#FF5722] shadow-[0_0_10px_#FF5722]'; 
    }
    
    return { score, statusLabel, statusColor, barColor, trend, trendColor };
  }

  const systemHealth = calculateSystemScore();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'safe': return <CheckCircle2 className="w-5 h-5 text-emerald-500" />
      case 'breach': return <XCircle className="w-5 h-5 text-red-500" />
      case 'warning': return <AlertTriangle className="w-5 h-5 text-orange-500" />
      case 'offline': return <Clock className="w-5 h-5 text-slate-400" />
      default: return null
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'gateway': return <Router className="w-4 h-4" />
      case 'plc': return <Cpu className="w-4 h-4" />
      case 'sensor': return <Wifi className="w-4 h-4" />
      case 'switch': return <HardDrive className="w-4 h-4" />
      default: return <Shield className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 relative z-0">
      {/* Animated Background: Grid + Threat Map */}
      <div className="absolute inset-0 z-[-1] pointer-events-none overflow-hidden">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(rgba(255,87,34,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,87,34,0.3) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        {/* Radial glow from center */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,87,34,0.06)_0%,_transparent_70%)]" />
        
        {/* Inline SVG World Map */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.07]" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Simplified continent outlines */}
          {/* North America */}
          <path d="M150,120 L180,100 L220,95 L250,105 L260,130 L240,160 L220,180 L200,200 L180,220 L160,210 L140,190 L130,160 L135,140 Z" stroke="#FF5722" strokeWidth="0.8" fill="rgba(255,87,34,0.05)" />
          {/* South America */}
          <path d="M220,260 L240,250 L260,270 L270,310 L260,350 L240,380 L220,390 L210,370 L200,340 L210,300 Z" stroke="#FF5722" strokeWidth="0.8" fill="rgba(255,87,34,0.05)" />
          {/* Europe */}
          <path d="M440,100 L460,90 L490,95 L510,110 L500,130 L480,140 L460,135 L445,125 Z" stroke="#FF5722" strokeWidth="0.8" fill="rgba(255,87,34,0.05)" />
          {/* Africa */}
          <path d="M460,180 L490,170 L520,190 L530,230 L520,280 L500,310 L480,320 L460,300 L450,260 L445,220 Z" stroke="#FF5722" strokeWidth="0.8" fill="rgba(255,87,34,0.05)" />
          {/* Asia */}
          <path d="M530,80 L600,70 L680,90 L750,110 L770,140 L740,170 L700,180 L650,170 L600,160 L560,150 L540,130 L525,110 Z" stroke="#FF5722" strokeWidth="0.8" fill="rgba(255,87,34,0.05)" />
          {/* Australia */}
          <path d="M750,300 L790,290 L830,300 L840,330 L820,350 L790,355 L760,340 L750,320 Z" stroke="#FF5722" strokeWidth="0.8" fill="rgba(255,87,34,0.05)" />
          {/* Grid meridians */}
          <line x1="0" y1="250" x2="1000" y2="250" stroke="#FF5722" strokeWidth="0.3" opacity="0.3" />
          <line x1="500" y1="0" x2="500" y2="500" stroke="#FF5722" strokeWidth="0.3" opacity="0.3" />
          <ellipse cx="500" cy="250" rx="480" ry="230" stroke="#FF5722" strokeWidth="0.3" opacity="0.2" />
          <ellipse cx="500" cy="250" rx="320" ry="230" stroke="#FF5722" strokeWidth="0.3" opacity="0.15" />
          <ellipse cx="500" cy="250" rx="160" ry="230" stroke="#FF5722" strokeWidth="0.3" opacity="0.1" />
        </svg>

        {/* Animated scan line */}
        <div className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF5722]/40 to-transparent" style={{ animation: 'scanline 4s ease-in-out infinite' }} />
        
        {/* Threat nodes with pulsing animation */}
        <div className="absolute top-[28%] left-[18%] w-2 h-2 bg-red-500 rounded-full shadow-[0_0_12px_#EF4444,0_0_24px_rgba(239,68,68,0.3)] animate-pulse" />
        <div className="absolute top-[22%] left-[48%] w-2 h-2 bg-[#FF5722] rounded-full shadow-[0_0_12px_#FF5722,0_0_24px_rgba(255,87,34,0.3)] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-[35%] left-[72%] w-2 h-2 bg-red-500 rounded-full shadow-[0_0_12px_#EF4444,0_0_24px_rgba(239,68,68,0.3)] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[55%] left-[25%] w-1.5 h-1.5 bg-[#FF5722] rounded-full shadow-[0_0_8px_#FF5722] animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-[40%] left-[55%] w-1.5 h-1.5 bg-red-400 rounded-full shadow-[0_0_8px_rgba(248,113,113,0.6)] animate-pulse" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-[60%] left-[80%] w-1.5 h-1.5 bg-[#FF5722] rounded-full shadow-[0_0_8px_#FF5722] animate-pulse" style={{ animationDelay: '2.5s' }} />
        
        {/* Connection lines between nodes */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.08]" preserveAspectRatio="none">
          <line x1="18%" y1="28%" x2="48%" y2="22%" stroke="#FF5722" strokeWidth="0.5" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" from="0" to="-8" dur="2s" repeatCount="indefinite" />
          </line>
          <line x1="48%" y1="22%" x2="72%" y2="35%" stroke="#FF5722" strokeWidth="0.5" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" from="0" to="-8" dur="2s" repeatCount="indefinite" />
          </line>
          <line x1="25%" y1="55%" x2="55%" y2="40%" stroke="#EF4444" strokeWidth="0.5" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" from="0" to="-8" dur="3s" repeatCount="indefinite" />
          </line>
          <line x1="55%" y1="40%" x2="80%" y2="60%" stroke="#FF5722" strokeWidth="0.5" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" from="0" to="-8" dur="2.5s" repeatCount="indefinite" />
          </line>
        </svg>
      </div>

      {/* Header Section */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center justify-between glass-panel p-4 sm:p-5 lg:p-6 rounded-[24px] lg:rounded-[32px]">
        <div className="flex items-center gap-3 lg:gap-4">
          <div className="bg-primary/10 p-2.5 lg:p-3.5 rounded-xl lg:rounded-2xl border border-primary/20 shadow-[0_0_15px_rgba(255,87,34,0.2)]">
            <Shield className="w-6 h-6 lg:w-8 lg:h-8 text-primary" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#E0E0E0] tracking-tight">Grid Command</h2>
            <p className="text-slate-400 font-medium text-xs sm:text-sm">Real-time infrastructure security & health overview.</p>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
          <div className="relative group flex-1 sm:min-w-[200px] lg:min-w-[240px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search hardware..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 sm:h-12 pl-11 pr-4 bg-[#1A1C23] border border-white/10 rounded-xl sm:rounded-2xl text-sm font-medium text-[#E0E0E0] placeholder:text-slate-500 focus:ring-4 focus:ring-primary/20 transition-all outline-none"
            />
          </div>
          <div className="flex gap-2 sm:gap-3">
            <Link 
              href="/people"
              className="flex items-center justify-center flex-1 sm:flex-none h-10 sm:h-12 px-4 sm:px-6 bg-[#1A1C23] text-slate-300 border border-white/10 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold hover:bg-white/5 transition-all shadow-sm active:scale-95"
            >
              <Users className="w-4 h-4 mr-2 hidden sm:block" />
              <span>Personnel</span>
            </Link>
            <button 
              onClick={() => {
                setFormData({ name: "", type: "Gateway", location: "", ipAddress: "", macAddress: "" })
                setIsAddOpen(true)
              }}
              className="flex-1 sm:flex-none h-10 sm:h-12 px-4 sm:px-6 bg-[#1A1C23] text-primary border border-primary rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold hover:bg-primary/10 transition-all shadow-xl shadow-primary/10 active:scale-95"
            >
              Add Hardware
            </button>
            <button className="flex-1 sm:flex-none h-10 sm:h-12 px-4 sm:px-6 bg-[#D32F2F] text-white rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold hover:bg-[#B71C1C] transition-all shadow-[0_0_20px_rgba(211,47,47,0.4)] active:scale-95">
              Lockdown
            </button>
          </div>
        </div>
      </div>

      {/* Top Stats & Viz */}
      <div className={`grid transition-all duration-500 ease-in-out ${isTopStatsCollapsed ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100'}`}>
        <div className="overflow-hidden min-h-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 pb-2">
            {/* Integrity Score */}
            <div className="lg:col-span-4 glass-panel p-5 sm:p-6 lg:p-8 rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] border-t-8 border-t-primary flex flex-col justify-between group overflow-hidden relative">
              <div className="absolute -right-12 -top-12 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-700 pointer-events-none">
                <Zap className="w-48 lg:w-64 h-48 lg:h-64 rotate-12" />
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-4 sm:mb-6 lg:mb-8">
                  <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">System Integrity</span>
                  <Badge variant="outline" className={`font-bold px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs ${systemHealth.trendColor}`}>{systemHealth.trend} Trend</Badge>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter text-[#E0E0E0]">{systemHealth.score}</span>
                  <span className="text-xl sm:text-2xl font-bold text-slate-600">/100</span>
                </div>
              </div>
              
              <div className="mt-4 sm:mt-6 lg:mt-8">
                <div className="w-full h-1 sm:h-1.5 bg-slate-800 rounded-full overflow-hidden mb-3 sm:mb-4 relative">
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:4px_100%] opacity-50 z-10 pointer-events-none" />
                  <div 
                    className={`h-full ${systemHealth.barColor} rounded-full transition-all duration-1000 ease-out`} 
                    style={{ width: `${systemHealth.score}%` }} 
                  />
                </div>
                <p className="text-xs sm:text-sm font-bold text-slate-500 flex items-center gap-2 uppercase tracking-wide">
                  {systemHealth.score >= 90 ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <AlertTriangle className={`w-4 h-4 ${systemHealth.statusColor.split(' ')[0]}`} />} 
                  STATUS: <span className={systemHealth.statusColor}>{systemHealth.statusLabel}</span>
                </p>
              </div>
            </div>

            {/* Active Topology Summary Wrapper */}
            <div className="lg:col-span-8 glass-panel rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] overflow-hidden flex flex-col p-5 sm:p-6 lg:p-8">
               <h3 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-[#E0E0E0] mb-5 sm:mb-6 lg:mb-8 flex items-center gap-2 sm:gap-3">
                  <div className="p-2 bg-gradient-to-br from-[#FF5722]/20 to-red-500/10 rounded-xl border border-[#FF5722]/30 shadow-[0_0_10px_rgba(255,87,34,0.2)]">
                    <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-[#FF5722]" />
                  </div>
                  Active Infrastructure Topology
               </h3>
               
               <div className="flex flex-col gap-6 lg:gap-8">
                 {/* Network Alerts */}
                 <div className="w-full">
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">Network Alerts</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="relative group p-4 lg:p-5 rounded-2xl bg-[#1A1C23] border border-red-500/50 hover:border-red-400 transition-all duration-300 shadow-[0_0_15px_rgba(239,68,68,0.15)] hover:shadow-[0_0_20px_rgba(239,68,68,0.3)] overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-red-500/10 to-transparent rounded-bl-[40px] pointer-events-none" />
                        <div className="flex items-center justify-between relative">
                          <div className="flex items-center gap-2.5">
                            <div className="p-2 bg-red-500/10 rounded-xl"><XCircle className="w-4 h-4 text-red-500" /></div>
                            <span className="text-xs font-extrabold text-slate-300 uppercase tracking-wider">Critical</span>
                          </div>
                          <span className="text-2xl lg:text-3xl font-black text-red-500 tabular-nums drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]">{hardware.filter(h => h.status === 'breach').length}</span>
                        </div>
                      </div>
                      
                      <div className="relative group p-4 lg:p-5 rounded-2xl bg-[#1A1C23] border border-[#FF5722]/50 hover:border-[#FF5722] transition-all duration-300 shadow-[0_0_15px_rgba(255,87,34,0.15)] hover:shadow-[0_0_20px_rgba(255,87,34,0.3)] overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#FF5722]/10 to-transparent rounded-bl-[40px] pointer-events-none" />
                        <div className="flex items-center justify-between relative">
                          <div className="flex items-center gap-2.5">
                            <div className="p-2 bg-[#FF5722]/10 rounded-xl"><AlertTriangle className="w-4 h-4 text-[#FF5722]" /></div>
                            <span className="text-xs font-extrabold text-slate-300 uppercase tracking-wider">Warnings</span>
                          </div>
                          <span className="text-2xl lg:text-3xl font-black text-[#FF5722] tabular-nums drop-shadow-[0_0_8px_rgba(255,87,34,0.8)]">{hardware.filter(h => h.status === 'warning').length}</span>
                        </div>
                      </div>
                      
                      <div className="relative group p-4 lg:p-5 rounded-2xl bg-[#1A1C23] border border-slate-700/80 hover:border-slate-600 transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.05)] overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-slate-600/10 to-transparent rounded-bl-[40px] pointer-events-none" />
                        <div className="flex items-center justify-between relative">
                          <div className="flex items-center gap-2.5">
                            <div className="p-2 bg-slate-700/50 rounded-xl"><Clock className="w-4 h-4 text-slate-400" /></div>
                            <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Offline</span>
                          </div>
                          <span className="text-2xl lg:text-3xl font-black text-slate-500 tabular-nums">{hardware.filter(h => h.status === 'offline').length}</span>
                        </div>
                      </div>
                    </div>
                 </div>

                 {/* Device Bars */}
                 <div>
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">Hardware Inventory</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {['Gateway', 'PLC', 'Sensor', 'Switch', 'Controller'].map(type => {
                         const items = hardware.filter(h => h.type.toLowerCase() === type.toLowerCase())
                         if (items.length === 0) return null
                         const safeCount = items.filter(h => h.status === 'safe').length
                         const warningCount = items.filter(h => h.status === 'warning').length
                         const breachCount = items.filter(h => h.status === 'breach').length
                         const offlineCount = items.filter(h => h.status === 'offline').length
                         return (
                            <div key={type} className="group bg-[#1A1C23] hover:bg-[#252830] backdrop-blur-sm rounded-2xl p-4 border border-white/5 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,87,34,0.15)]">
                               <div className="flex items-center justify-between mb-3">
                                 <div className="flex items-center gap-3">
                                   <div className="p-2 bg-slate-800 rounded-xl border border-white/5 text-slate-400 group-hover:text-primary group-hover:border-primary/30 transition-all duration-300">
                                     {getTypeIcon(type)}
                                   </div>
                                   <span className="text-xs font-extrabold text-[#E0E0E0] uppercase tracking-[0.15em]">{type}</span>
                                 </div>
                                 <div className="flex items-center gap-2">
                                   <span className="text-lg font-black text-[#E0E0E0]">{items.length}</span>
                                   <span className="text-[10px] font-bold text-slate-500 uppercase">units</span>
                                 </div>
                               </div>
                               
                               {/* Glowing Dashed Progress Bar */}
                               <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden flex relative shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]">
                                  <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:4px_100%] opacity-50 z-10 pointer-events-none" />
                                  
                                  {safeCount > 0 && <div style={{width: `${(safeCount/items.length)*100}%`}} className="h-full bg-gradient-to-r from-[#FF5722] to-[#FF8A65] shadow-[0_0_10px_#FF5722] transition-all duration-700 ease-out" title={`${safeCount} Safe`} />}
                                  {warningCount > 0 && <div style={{width: `${(warningCount/items.length)*100}%`}} className="h-full bg-gradient-to-r from-red-500 to-red-400 shadow-[0_0_10px_#EF4444] transition-all duration-700 ease-out" title={`${warningCount} Warning`} />}
                                  {breachCount > 0 && <div style={{width: `${(breachCount/items.length)*100}%`}} className="h-full bg-gradient-to-r from-red-600 to-red-700 shadow-[0_0_10px_#991B1B] transition-all duration-700 ease-out" title={`${breachCount} Breach`} />}
                                  {offlineCount > 0 && <div style={{width: `${(offlineCount/items.length)*100}%`}} className="h-full bg-slate-600 transition-all duration-700 ease-out" title={`${offlineCount} Offline`} />}
                               </div>
                               
                               <div className="flex items-center gap-3 mt-2.5">
                                 {safeCount > 0 && <span className="flex items-center gap-1 text-[10px] font-bold text-[#FF8A65] drop-shadow-[0_0_2px_#FF5722]"><span className="w-1.5 h-1.5 rounded-full bg-[#FF5722]" />{safeCount} tracked</span>}
                                 {warningCount > 0 && <span className="flex items-center gap-1 text-[10px] font-bold text-red-400 drop-shadow-[0_0_2px_#EF4444]"><span className="w-1.5 h-1.5 rounded-full bg-red-500" />{warningCount} warn</span>}
                                 {breachCount > 0 && <span className="flex items-center gap-1 text-[10px] font-bold text-red-600 drop-shadow-[0_0_2px_#991B1B]"><span className="w-1.5 h-1.5 rounded-full bg-red-600" />{breachCount} breach</span>}
                                 {offlineCount > 0 && <span className="flex items-center gap-1 text-[10px] font-bold text-slate-500"><span className="w-1.5 h-1.5 rounded-full bg-slate-600" />{offlineCount} off</span>}
                               </div>
                            </div>
                         )
                      })}
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Collapse Toggle Button */}
      <div className="flex justify-center -mt-4 sm:-mt-6 mb-2 relative z-10">
         <button 
           onClick={() => setIsTopStatsCollapsed(!isTopStatsCollapsed)}
           className="bg-[#1A1C23] border border-white/10 text-slate-500 hover:text-[#FF5722] hover:border-[#FF5722]/30 p-1.5 sm:p-2 rounded-full shadow-[0_4px_16px_rgba(0,0,0,0.4)] transition-all hover:scale-110 active:scale-95"
         >
           <ChevronUp className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-500 ease-in-out ${isTopStatsCollapsed ? 'rotate-180' : ''}`} />
         </button>
      </div>

      {/* Main Content Sections: Tabs */}
      <div className="space-y-4 sm:space-y-6">
        <div className="flex items-center gap-1 sm:gap-2 border-b border-white/10 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('infrastructure')}
            className={`px-4 sm:px-6 lg:px-8 py-3 sm:py-4 text-xs sm:text-sm font-bold transition-all relative whitespace-nowrap ${activeTab === 'infrastructure' ? 'text-[#FF5722]' : 'text-slate-500 hover:text-[#E0E0E0]'}`}
          >
            Infrastructure Network
            {activeTab === 'infrastructure' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#FF5722] shadow-[0_0_10px_#FF5722] rounded-full" />}
          </button>
          <button 
            onClick={() => setActiveTab('logs')}
            className={`px-4 sm:px-6 lg:px-8 py-3 sm:py-4 text-xs sm:text-sm font-bold transition-all relative whitespace-nowrap ${activeTab === 'logs' ? 'text-[#FF5722]' : 'text-slate-500 hover:text-[#E0E0E0]'}`}
          >
            Event Intelligence & Alerts
            {activeTab === 'logs' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#FF5722] shadow-[0_0_10px_#FF5722] rounded-full" />}
          </button>
        </div>

        {activeTab === 'infrastructure' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 animate-in fade-in zoom-in-95 duration-500">
            {filteredHardware.map((hw) => (
              <div 
                key={hw.id} 
                onClick={() => setSelectedHardware(hw)}
                className={`glass-panel p-4 sm:p-5 lg:p-6 rounded-[20px] sm:rounded-[28px] lg:rounded-[32px] border-2 transition-all hover:scale-[1.02] cursor-pointer group ${
                  hw.status === 'breach' ? 'border-red-500/50 bg-red-500/10 shadow-[0_0_20px_rgba(239,68,68,0.2)]' : 
                  hw.status === 'warning' ? 'border-[#FF5722]/50 bg-[#FF5722]/10 shadow-[0_0_20px_rgba(255,87,34,0.2)]' : 
                  'border-white/5 bg-[#1A1C23] hover:border-white/20'
                }`}
              >
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-3 rounded-2xl shadow-sm ${
                    hw.status === 'breach' ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(239,68,68,0.5)]' : 
                    hw.status === 'warning' ? 'bg-[#FF5722] text-white shadow-[0_0_15px_rgba(255,87,34,0.5)]' : 
                    'bg-slate-800 text-slate-400'
                  }`}>
                    {getTypeIcon(hw.type)}
                  </div>
                  <div className="flex flex-col items-end">
                    {getStatusIcon(hw.status)}
                    <span className={`text-[10px] font-black uppercase mt-2 ${
                      hw.status === 'breach' ? 'text-red-500 drop-shadow-[0_0_5px_rgba(239,68,68,0.8)]' : 
                      hw.status === 'warning' ? 'text-[#FF5722] drop-shadow-[0_0_5px_rgba(255,87,34,0.8)]' : 
                      'text-slate-500'
                    }`}>{hw.status}</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-extrabold text-[#E0E0E0] group-hover:text-[#FF5722] transition-colors truncate">{hw.name}</h5>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{hw.type} • {hw.location}</p>
                  </div>
                  
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-black text-slate-500 uppercase">Address</span>
                      <span className="text-xs font-mono text-slate-300 tracking-tight">{hw.ipAddress}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] font-black text-slate-500 uppercase">Check</span>
                      <span className="text-xs font-medium text-slate-300 block">{hw.lastChecked}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-4 sm:gap-6 lg:gap-8 animate-in fade-in slide-in-from-right-4 duration-500">
            {/* Logs List - Repurposed */}
            <div className="glass-panel p-4 sm:p-6 lg:p-8 rounded-[24px] sm:rounded-[32px] lg:rounded-[40px]">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-extrabold text-[#E0E0E0] flex items-center gap-3">
                  <Activity className="w-6 h-6 text-[#FF5722] drop-shadow-[0_0_8px_rgba(255,87,34,0.8)]" /> Recent Grid Activity
                </h3>
                <button className="text-xs font-bold text-[#FF5722] hover:text-[#FF8A65] hover:underline">Full Audit Log</button>
              </div>
              <div className="space-y-6">
                {MOCK_EVENTS.map(event => (
                  <div key={event.id} className="flex items-center gap-5 p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-white/10 transition-all">
                    <div className={`w-3 h-3 rounded-full ${
                      event.eventType === 'entry' ? 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]' : 
                      event.eventType === 'breach' ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]' : 
                      'bg-slate-500'
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm font-extrabold text-[#E0E0E0]">{event.personName || 'External Signal Detected'}</p>
                      <p className="text-[11px] font-medium text-slate-400">{event.zoneName} • {event.eventType.toUpperCase()}</p>
                    </div>
                    <span className="text-[11px] font-mono font-bold text-slate-500">{new Date(event.timestamp).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Alerts List - Repurposed */}
            <div className="glass-panel p-4 sm:p-6 lg:p-8 rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] overflow-hidden w-full">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-extrabold text-[#E0E0E0] flex items-center gap-3">
                  <AlertTriangle className="w-6 h-6 text-[#FF5722] drop-shadow-[0_0_8px_rgba(255,87,34,0.8)]" /> Security Intelligence
                </h3>
                <button className="text-xs font-bold text-[#FF5722] hover:text-[#FF8A65] hover:underline">Manage Alerts</button>
              </div>
              <div className="flex overflow-x-auto pb-6 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 gap-4 sm:gap-5 lg:gap-6 snap-x hide-scrollbar">
                {MOCK_ALERTS.map(alert => (
                  <div key={alert.id} className={`flex-none w-[280px] sm:w-[320px] lg:w-[380px] snap-center p-5 rounded-[24px] border-2 ${
                    alert.resolved ? 'bg-emerald-500/10 border-emerald-500/30' : 
                    alert.severity === 'critical' ? 'bg-red-500/10 border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.15)]' : 
                    'bg-[#FF5722]/10 border-[#FF5722]/50 shadow-[0_0_15px_rgba(255,87,34,0.15)]'
                  } flex flex-col gap-4 transition-transform hover:scale-[1.02]`}>
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-2xl ${
                        alert.resolved ? 'bg-emerald-600 text-white' : 
                        alert.severity === 'critical' ? 'bg-red-600 text-white shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-[#FF5722] text-white shadow-[0_0_10px_rgba(255,87,34,0.5)]'
                      } shrink-0`}>
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0 pt-1">
                        <div className="flex justify-between items-start mb-1 gap-2">
                          <h6 className="font-extrabold text-[#E0E0E0] leading-tight truncate">{alert.alertType}</h6>
                          <span className={`text-[10px] font-black uppercase shrink-0 ${
                             alert.resolved ? 'text-emerald-500 drop-shadow-[0_0_3px_rgba(16,185,129,0.5)]' : 
                             alert.severity === 'critical' ? 'text-red-500 drop-shadow-[0_0_3px_rgba(239,68,68,0.5)]' : 'text-[#FF5722] drop-shadow-[0_0_3px_rgba(255,87,34,0.5)]'
                          }`}>{alert.severity}</span>
                        </div>
                        <p className="text-xs font-medium text-slate-400 truncate">{alert.zoneName}</p>
                      </div>
                    </div>
                    
                    {!alert.resolved && (
                      <div className="flex gap-4 mt-auto pt-4 border-t border-white/10">
                        <button className="text-[11px] font-black text-[#FF5722] uppercase tracking-widest hover:underline transition-all hover:text-[#FF8A65]">Execute Protocol</button>
                        <button className="text-[11px] font-black text-slate-500 uppercase tracking-widest hover:underline transition-all hover:text-[#E0E0E0]">Mute Node</button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Hardware Details Modal */}
      <Dialog open={!!selectedHardware} onOpenChange={(open) => !open && setSelectedHardware(null)}>
        <DialogContent className="max-w-[calc(100vw-2rem)] sm:max-w-md rounded-[24px] sm:rounded-[32px] p-4 sm:p-6 lg:p-8 bg-[#15171C]/95 backdrop-blur-2xl border border-white/10 text-white">
          {selectedHardware && (
            <>
              <DialogHeader className="mb-6">
                <div className="flex items-center gap-4">
                  <div className={`p-4 rounded-2xl shadow-sm ${
                    selectedHardware.status === 'breach' ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(239,68,68,0.5)]' : 
                    selectedHardware.status === 'warning' ? 'bg-[#FF5722] text-white shadow-[0_0_15px_rgba(255,87,34,0.5)]' : 
                    'bg-slate-800 text-slate-400 border border-white/5'
                  }`}>
                    {getTypeIcon(selectedHardware.type)}
                  </div>
                  <div>
                    <DialogTitle className="text-2xl font-extrabold text-[#E0E0E0] tracking-tight">
                      {selectedHardware.name}
                    </DialogTitle>
                    <DialogDescription className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">
                      {selectedHardware.type} • {selectedHardware.location}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-[#1A1C23] border border-white/5 rounded-2xl">
                  <span className="text-xs font-bold text-slate-500 uppercase">Operational Status</span>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(selectedHardware.status)}
                    <span className={`text-sm font-black uppercase ${
                      selectedHardware.status === 'breach' ? 'text-red-500 drop-shadow-[0_0_5px_rgba(239,68,68,0.5)]' : 
                      selectedHardware.status === 'warning' ? 'text-[#FF5722] drop-shadow-[0_0_5px_rgba(255,87,34,0.5)]' : 
                      'text-emerald-500 drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]'
                    }`}>{selectedHardware.status}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="p-4 bg-[#1A1C23] border border-white/5 rounded-2xl">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">IP Address</span>
                    <span className="text-sm font-mono font-bold text-[#E0E0E0]">{selectedHardware.ipAddress}</span>
                  </div>
                  <div className="p-4 bg-[rgba(255,87,34,0.05)] border border-[#FF5722]/30 rounded-2xl shadow-[0_0_10px_rgba(255,87,34,0.1)]">
                    <span className="text-[10px] font-black text-[#FF5722] uppercase tracking-widest block mb-1">MAC Address (UID)</span>
                    <span className="text-sm font-mono font-bold text-[#E0E0E0]">{selectedHardware.macAddress}</span>
                  </div>
                  <div className="p-4 bg-[#1A1C23] border border-white/5 rounded-2xl">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Last Sync</span>
                    <span className="text-sm font-bold text-[#E0E0E0]">{selectedHardware.lastChecked}</span>
                  </div>
                  <div className="p-4 bg-[#1A1C23] border border-white/5 rounded-2xl">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Hardware ID</span>
                    <span className="text-sm font-mono font-bold text-[#E0E0E0]">{selectedHardware.id.toUpperCase()}</span>
                  </div>
                </div>
                
                <div className="pt-4 flex flex-col sm:flex-row justify-between gap-3">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        setFormData(selectedHardware)
                        setIsEditOpen(true)
                      }} 
                      className="px-5 py-2.5 bg-[#1A1C23] border border-white/10 text-slate-300 rounded-xl text-sm font-bold hover:bg-white/5 transition-colors"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => {
                        deleteHardware(selectedHardware.id)
                        setSelectedHardware(null)
                      }} 
                      className="px-5 py-2.5 bg-red-500/10 border border-red-500/30 text-red-500 rounded-xl text-sm font-bold hover:bg-red-500/20 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setSelectedHardware(null)} className="px-5 py-2.5 bg-[#1A1C23] border border-white/10 text-slate-300 rounded-xl text-sm font-bold hover:bg-white/5 transition-colors">
                      Close
                    </button>
                    <button className="px-5 py-2.5 bg-[#D32F2F] text-white shadow-[0_0_15px_rgba(211,47,47,0.4)] rounded-xl text-sm font-bold hover:bg-[#B71C1C] transition-colors">
                      Diagnostics
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Add / Edit Hardware Form Modal */}
      <Dialog open={isAddOpen || isEditOpen} onOpenChange={(open) => {
        if (!open) {
          setIsAddOpen(false);
          setIsEditOpen(false);
        }
      }}>
        <DialogContent className="max-w-[calc(100vw-2rem)] sm:max-w-md rounded-[24px] sm:rounded-[32px] p-4 sm:p-6 lg:p-8 bg-[#15171C]/95 backdrop-blur-2xl border border-white/10 text-white">
          <DialogHeader className="mb-6">
            <DialogTitle className="text-2xl font-extrabold text-[#E0E0E0] tracking-tight">
              {isAddOpen ? "Add New Hardware" : "Edit Hardware"}
            </DialogTitle>
            <DialogDescription className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">
              Securely authenticate & connect infrastructure.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={async (e) => {
            e.preventDefault()
            setIsAuthenticating(true)
            
            // Simulate 1.5s Authentication/Verification of the MAC array
            await new Promise((res) => setTimeout(res, 1500))
            
            setIsAuthenticating(false)
            
            if (isAddOpen) {
              const newHardware: Hardware = {
                id: `HW-${Date.now().toString().slice(-6)}`,
                name: formData.name!,
                type: formData.type!,
                status: 'safe', // Defaults to safe
                lastChecked: 'Just now',
                location: formData.location!,
                ipAddress: formData.ipAddress,
                macAddress: formData.macAddress!
              }
              addHardware(newHardware)
              setIsAddOpen(false)
            } else if (isEditOpen && formData.id) {
              updateHardware(formData.id, formData)
              if (selectedHardware?.id === formData.id) {
                setSelectedHardware({ ...selectedHardware, ...formData } as Hardware)
              }
              setIsEditOpen(false)
            }
          }} className="space-y-4">
            
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase">Hardware Name</label>
              <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="mt-1 w-full h-11 px-4 bg-[#1A1C23] border border-white/10 rounded-xl text-sm font-medium text-[#E0E0E0] focus:ring-2 focus:ring-[#FF5722]/50 outline-none" />
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="text-xs font-bold text-slate-400 uppercase">Type</label>
                  <select required value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="mt-1 w-full h-11 px-4 bg-[#1A1C23] border border-white/10 rounded-xl text-sm font-medium text-[#E0E0E0] focus:ring-2 focus:ring-[#FF5722]/50 outline-none pb-1">
                    <option value="Gateway">Gateway</option>
                    <option value="PLC">PLC</option>
                    <option value="Sensor">Sensor</option>
                    <option value="Switch">Switch</option>
                    <option value="Controller">Controller</option>
                  </select>
               </div>
               <div>
                  <label className="text-xs font-bold text-slate-400 uppercase">Location</label>
                  <input required type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="mt-1 w-full h-11 px-4 bg-[#1A1C23] border border-white/10 rounded-xl text-sm font-medium text-[#E0E0E0] focus:ring-2 focus:ring-[#FF5722]/50 outline-none" />
               </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-400 uppercase">IP Address (Optional)</label>
              <input type="text" placeholder="192.168.x.x" value={formData.ipAddress} onChange={e => setFormData({...formData, ipAddress: e.target.value})} className="mt-1 w-full h-11 px-4 font-mono bg-[#1A1C23] border border-white/10 rounded-xl text-sm font-medium text-[#E0E0E0] focus:ring-2 focus:ring-[#FF5722]/50 outline-none" />
            </div>

            <div>
               <label className="text-[10px] font-black text-[#FF5722] uppercase tracking-widest block mb-1">MAC Address (For Auth Verification)</label>
               <input required type="text" placeholder="00:00:00:00:00:00" value={formData.macAddress} onChange={e => setFormData({...formData, macAddress: e.target.value})} className="w-full h-11 px-4 font-mono uppercase bg-[rgba(255,87,34,0.05)] border border-[#FF5722]/30 text-[#FF5722] rounded-xl text-sm font-bold focus:ring-2 focus:ring-[#FF5722]/60 outline-none" />
            </div>

            <div className="pt-6 flex justify-end gap-3">
               <button type="button" onClick={() => {setIsAddOpen(false); setIsEditOpen(false);}} className="px-5 py-2.5 bg-[#1A1C23] border border-white/10 text-slate-300 rounded-xl text-sm font-bold hover:bg-white/5 transition-colors">
                 Cancel
               </button>
               <button disabled={isAuthenticating} type="submit" className="px-5 py-2.5 bg-[#FF5722] text-[#0F1115] rounded-xl text-sm font-bold hover:bg-[#FF8A65] transition-colors shadow-[0_0_15px_rgba(255,87,34,0.4)] min-w-[120px] flex items-center justify-center">
                 {isAuthenticating ? <Activity className="w-4 h-4 animate-spin text-[#0F1115]" /> : "Save & Verify"}
               </button>
             </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

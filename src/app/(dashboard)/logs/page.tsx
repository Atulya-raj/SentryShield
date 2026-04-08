"use client"

import { useState, useEffect, useMemo } from "react"
import { ShieldAlert, Server, Network, Shield, AlertTriangle, Fingerprint, Search, Lock, PlaySquare, StopCircle, Zap, X, Activity, RefreshCcw, Printer, ChevronDown, Plus, Filter, Database, Crosshair } from "lucide-react"
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  ReferenceLine,
  AreaChart,
  Area
} from "recharts"
import { toast } from "sonner"
import { useAppStore } from "@/store/useAppStore"

// Mock Chart data to look more like network traffic / threat data
const CHART_DATA = [
  { time: '00:00', safeTraffic: 1200, threats: 15, anomalies: 40 },
  { time: '04:00', safeTraffic: 2100, threats: 35, anomalies: 55 },
  { time: '08:00', safeTraffic: 4800, threats: 120, anomalies: 150 },
  { time: '12:00', safeTraffic: 6200, threats: 85, anomalies: 210 },
  { time: '16:00', safeTraffic: 5100, threats: 240, anomalies: 190 },
  { time: '20:00', safeTraffic: 3900, threats: 90, anomalies: 110 },
  { time: '24:00', safeTraffic: 1100, threats: 10, anomalies: 30 },
]

export default function SiemPage() {
  const { hardware } = useAppStore()
  
  const [logs, setLogs] = useState<any[]>([])
  const [streamActive, setStreamActive] = useState(true)
  const [actionLog, setActionLog] = useState<any | null>(null)
  const [systemShutdown, setSystemShutdown] = useState(false)
  const [isolatedSources, setIsolatedSources] = useState<string[]>([])
  const [timeFilter, setTimeFilter] = useState('Live')

  // Derive unique locations from hardware for zoning
  const activeZones = useMemo(() => {
    const locs = hardware.map(h => h.location).filter(Boolean)
    const unique = Array.from(new Set(locs))
    return unique.length > 0 ? ["Global Grid", ...unique] : ["Global Grid"]
  }, [hardware])
  const [activeZone, setActiveZone] = useState("Global Grid")

  // Dynamic log generator matching hardware
  useEffect(() => {
    if (!streamActive) return
    const severities = ['info', 'info', 'info', 'low', 'warning', 'critical']; // Weighted towards info
    const protocols = ['TCP/IP', 'Modbus TCP', 'DNP3', 'IEC 61850', 'Proprietary'];

    const interval = setInterval(() => {
      // Pick random hardware or fallback
      let sourceName = "DMZ-Gateway-01";
      if (hardware.length > 0) {
        const availableParams = activeZone === "Global Grid" 
          ? hardware 
          : hardware.filter(h => h.location === activeZone);
          
        const selectionSource = availableParams.length > 0 ? availableParams : hardware;
        sourceName = selectionSource[Math.floor(Math.random() * selectionSource.length)].name;
      }

      // If isolated, skip generating logs from it or mark offline
      if (isolatedSources.includes(sourceName)) return;

      const severity = severities[Math.floor(Math.random() * severities.length)];
      const protocol = protocols[Math.floor(Math.random() * protocols.length)];
      
      let msg = "";
      if (severity === 'critical') msg = `[ALERT] Anomalous payload signature matched known ICS threat on ${sourceName}.`;
      else if (severity === 'warning') msg = `Multiple failed authentication attempts originating from untrusted external subnet.`;
      else if (severity === 'low') msg = `Spike in ${protocol} packet retransmissions. Possible network jitter.`;
      else msg = `Routine telemetry and state synchronization completed for ${sourceName}.`;

      const newLog = {
        id: Math.random().toString(36).substr(2, 9),
        time: new Date().toLocaleTimeString('en-US', { hour12: false }),
        source: sourceName,
        protocol,
        msg,
        severity
      }

      setLogs(prev => {
        const updated = [newLog, ...prev]
        if (updated.length > 60) updated.pop(); // keep log size manageable
        return updated;
      })
    }, 2000)
    
    return () => clearInterval(interval)
  }, [streamActive, hardware, activeZone, isolatedSources])

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500/10 border-red-500/20 text-red-500'
      case 'warning': return 'bg-orange-500/10 border-orange-500/20 text-orange-500'
      case 'low': return 'bg-yellow-500/10 border-yellow-500/20 text-yellow-500'
      default: return 'bg-slate-800/20 border-slate-700/30 text-slate-400'
    }
  }

  const handleManualRefresh = () => {
    setLogs([]);
    setStreamActive(false);
    setTimeout(() => setStreamActive(true), 500);
    toast.success("SIEM Analytics Reset", { description: "Log stream has been manually cleared." })
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12 font-sans">
      {systemShutdown && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center">
          <AlertTriangle className="w-24 h-24 text-red-600 mb-6 animate-pulse" />
          <h1 className="text-5xl font-black text-red-600 tracking-widest mb-2 uppercase text-center px-4">Grid Infrastructure Offline</h1>
          <p className="text-red-500/70 font-mono tracking-widest text-center px-4">CRITICAL SHUTDOWN INITIATED FOR SECURITY QUARANTINE</p>
          <button onClick={() => setSystemShutdown(false)} className="mt-12 px-10 py-4 bg-red-600/10 border border-red-600/50 text-red-500 hover:bg-red-600 hover:text-white rounded-2xl font-black transition-all">
             MANUAL RE-SYNCHRONIZATION
          </button>
        </div>
      )}

      {/* Action Modal */}
      {actionLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-500">
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[10px]" onClick={() => setActionLog(null)} />
          
          <div className="bg-[#0B1015] border border-slate-800 rounded-[32px] max-w-lg w-full overflow-hidden flex flex-col relative transform animate-in zoom-in-95 duration-500 shadow-2xl">
            <button 
              onClick={() => setActionLog(null)}
              className="absolute top-8 right-8 p-2 rounded-xl hover:bg-slate-800 text-slate-500 hover:text-white z-10 transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-10 pb-6">
              <div className="flex items-center gap-5 mb-8">
                <div className={`p-4 rounded-3xl ${actionLog.severity === 'critical' ? 'bg-red-500/20 text-red-500 shadow-[0_0_30px_rgba(239,68,68,0.2)]' : 'bg-orange-500/20 text-orange-500 shadow-[0_0_30px_rgba(249,115,22,0.2)]'}`}>
                  <ShieldAlert className="w-8 h-8 animate-pulse"/>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white tracking-tight mb-1">Threat Response</h3>
                  <p className="text-slate-500 text-[10px] font-black tracking-[0.2em] uppercase">Targeted Node: {actionLog.source}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-1 p-4 bg-slate-900/50 rounded-2xl border border-slate-800/80">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Protocol</span>
                    <p className="font-bold text-white text-sm tracking-tight">{actionLog.protocol}</p>
                  </div>
                  <div className="flex-1 p-4 bg-slate-900/50 rounded-2xl border border-slate-800/80">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Severity</span>
                    <p className={`font-bold text-sm tracking-tight uppercase flex items-center gap-2 ${actionLog.severity === 'critical' ? 'text-red-500' : 'text-orange-500'}`}>
                       <span className={`w-1.5 h-1.5 rounded-full animate-ping ${actionLog.severity === 'critical' ? 'bg-red-500' : 'bg-orange-500'}`} /> {actionLog.severity}
                    </p>
                  </div>
                </div>

                <div className="p-5 bg-slate-900/80 rounded-2xl border border-slate-800 relative">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Payload Trace</span>
                  <p className="text-slate-300 font-mono text-xs leading-relaxed">
                    "{actionLog.msg}"
                  </p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-slate-900/50 border-t border-slate-800 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => {
                    if (!isolatedSources.includes(actionLog.source)) {
                      setIsolatedSources([...isolatedSources, actionLog.source])
                    }
                    setActionLog(null)
                    toast.success("Security Node Isolated", {
                      description: `Active network traffic to ${actionLog.source} has been dropped.`
                    })
                  }}
                  className="w-full py-4 bg-red-600/10 border border-red-600/30 hover:bg-red-600/20 text-red-500 transition-all rounded-2xl font-black text-xs uppercase tracking-widest">
                  Isolate Hardware
                </button>
                <button 
                  onClick={() => setActionLog(null)}
                  className="w-full py-4 bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 transition-all rounded-2xl font-black text-xs uppercase tracking-widest">
                  Dismiss Alert
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Container - Redesigned to be a genuine SIEM Analytics Page */}
      <div className="bg-white/40 backdrop-blur-md rounded-[24px] sm:rounded-[32px] border border-white/60 overflow-hidden shadow-[0_20px_70px_-10px_rgba(0,0,0,0.05)]">
        
        {/* Header Section */}
        <div className="px-5 sm:px-8 py-6 border-b border-white/50 flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="bg-slate-900 text-white p-3 rounded-2xl shadow-xl shadow-slate-900/10">
               <Activity className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                SIEM Analytics
              </h1>
              <p className="text-slate-500 font-medium text-xs sm:text-sm">Real-time threat monitoring and network telemetry.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full xl:w-auto">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">Filter Zone:</span>
              <select 
                 value={activeZone}
                 onChange={(e) => setActiveZone(e.target.value)}
                 className="bg-white border border-slate-200 text-slate-700 text-sm font-bold rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer w-full"
              >
                {activeZones.map(z => <option key={z} value={z}>{z}</option>)}
              </select>
            </div>

            <div className="h-8 w-[1px] bg-slate-300 hidden sm:block" />

            <div className="flex bg-slate-100 p-1 rounded-xl">
               {['Live', '1H', '24H', '7D'].map(t => (
                 <button 
                    key={t} 
                    onClick={() => setTimeFilter(t)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${t === timeFilter ? 'bg-white shadow-sm text-primary' : 'text-slate-500 hover:text-slate-800'}`}
                 >
                   {t}
                 </button>
               ))}
            </div>

            <button 
              onClick={handleManualRefresh}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 text-white hover:bg-slate-800 transition-colors rounded-xl font-bold text-xs"
            >
              <RefreshCcw className={`w-4 h-4 ${streamActive ? 'animate-spin-slow' : ''}`} /> 
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>

        {/* Dashboard Content Area */}
        <div className="p-5 sm:p-8 flex flex-col xl:flex-row gap-8">
          
          {/* Left Stats Column */}
          <div className="w-full xl:w-72 grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-1 gap-4">
             <div className="bg-slate-900 rounded-3xl p-6 text-white relative overflow-hidden shadow-2xl shadow-slate-900/20">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <Network className="w-24 h-24" />
                </div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Analyzed Packets</p>
                <p className="text-3xl sm:text-4xl font-black tracking-tighter">84,204<span className="text-base text-slate-400">/hr</span></p>
                <p className="text-xs text-emerald-400 font-bold mt-4 flex items-center gap-1">
                  <TrendingUpIcon /> Nominal Volume
                </p>
             </div>

             <div className="glass-panel rounded-3xl p-6 relative">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Threat Mitigations</p>
                <p className="text-3xl sm:text-4xl font-black tracking-tighter text-red-500">142</p>
                <p className="text-xs text-red-600 font-bold mt-4">-12% from last week</p>
             </div>

             <div className="glass-panel rounded-3xl p-6 relative">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Grid Integrity Mode</p>
                <p className="text-xl sm:text-2xl font-black tracking-tight text-emerald-500 flex items-center gap-2 mt-1">
                  <Shield className="w-6 h-6" /> SECURE
                </p>
             </div>
          </div>

          {/* Right Data Visualization (Dark UI Theme) */}
          <div className="flex-1 bg-[#090D14] rounded-3xl p-6 border border-slate-800 shadow-inner relative">
             <div className="flex items-center justify-between mb-8">
                <h3 className="text-sm font-black text-white uppercase tracking-widest">Global Traffic & Anomaly Detection</h3>
                <div className="flex items-center gap-4 text-xs font-bold">
                   <span className="flex items-center gap-2 text-slate-400"><div className="w-3 h-3 bg-blue-500/50 rounded-full" /> Safe Traffic</span>
                   <span className="flex items-center gap-2 text-slate-400"><div className="w-3 h-3 bg-red-500/50 rounded-full" /> Threats</span>
                   <span className="flex items-center gap-2 text-slate-400"><div className="w-3 h-3 bg-purple-500/50 rounded-full" /> Anomalies</span>
                </div>
             </div>

             <div className="h-[260px] sm:h-[320px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={CHART_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorTrafficDark" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                       <linearGradient id="colorAnomalies" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                    <XAxis 
                      dataKey="time" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }}
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: '1px solid #1e293b', color: '#f8fafc' }}
                      itemStyle={{ fontWeight: 800 }}
                      labelStyle={{ color: '#94a3b8', marginBottom: '8px', fontSize: '12px' }}
                    />
                    <Area type="monotone" dataKey="safeTraffic" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorTrafficDark)" />
                    <Area type="monotone" dataKey="threats" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorThreats)" />
                    <Area type="monotone" dataKey="anomalies" stroke="#a855f7" strokeWidth={2} fillOpacity={1} fill="url(#colorAnomalies)" />
                  </AreaChart>
                </ResponsiveContainer>
             </div>
          </div>
        </div>

        {/* Live Terminal Log Stream */}
        <div className="bg-slate-900 border-t border-slate-800 p-5 sm:p-8 flex flex-col h-[400px]">
           <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-3">
                 <TerminalIcon /> Live Network Stream
              </h3>
              <div className="flex items-center gap-3">
                 {streamActive ? (
                   <span className="flex items-center gap-2 text-[10px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                     <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Listening
                   </span>
                 ) : (
                   <span className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                     <StopCircle className="w-3 h-3" /> Paused
                   </span>
                 )}
                 <div className="h-4 w-[1px] bg-slate-700 hidden sm:block" />
                 <p className="text-[10px] font-bold text-slate-500 hidden sm:block">DOUBLE CLICK ANOMALY TO EXAMINE</p>
              </div>
           </div>

           <div className="bg-[#05080f] rounded-2xl border border-slate-800 flex-1 overflow-hidden flex flex-col shadow-inner">
             {/* Terminal Header */}
             <div className="grid grid-cols-12 gap-4 bg-slate-800/80 p-3 sm:p-4 border-b border-slate-800 text-[9px] font-black text-slate-400 tracking-widest uppercase">
               <div className="col-span-3 sm:col-span-2 text-center sm:text-left">Timestamp</div>
               <div className="col-span-4 sm:col-span-2 hidden sm:block">Source Node</div>
               <div className="col-span-2 hidden md:block">Protocol</div>
               <div className="col-span-9 sm:col-span-6 md:col-span-6">System Log</div>
             </div>
             
             {/* Terminal Body */}
             <div className="flex-1 overflow-y-auto font-mono text-xs p-2">
               {logs.length === 0 && (
                 <div className="p-10 text-center text-slate-600 font-sans font-medium flex flex-col items-center justify-center h-full">
                    <Database className="w-8 h-8 mb-4 opacity-20" />
                    Waiting for encrypted packets...
                 </div>
               )}
               {logs.map((log) => log && (
                  <div 
                    key={log.id}
                    onDoubleClick={() => setActionLog(log)}
                    className={`grid grid-cols-12 gap-4 p-2 sm:p-3 my-1 rounded-xl transition-all hover:bg-slate-800/50 cursor-crosshair group ${getSeverityStyle(log.severity)}`}
                  >
                    <div className="col-span-3 sm:col-span-2 font-bold text-slate-500 flex items-center">{log.time}</div>
                    <div className="col-span-4 sm:col-span-2 hidden sm:flex items-center font-bold text-slate-300 truncate" title={log.source}>
                      {log.source.length > 12 ? log.source.substring(0, 10) + "..." : log.source}
                    </div>
                    <div className="col-span-2 hidden md:flex items-center">
                      <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-bold text-[8px] uppercase border border-slate-700">
                        {log.protocol}
                      </span>
                    </div>
                    <div className="col-span-9 sm:col-span-8 md:col-span-6 text-slate-400 group-hover:text-white transition-colors leading-relaxed flex items-center">
                      <span className="mr-2 text-slate-600">{'>'}</span> {log.msg}
                    </div>
                  </div>
               ))}
             </div>
           </div>
        </div>

      </div>

      <style jsx global>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  )
}

function TrendingUpIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  )
}

function TerminalIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5 text-blue-500"
    >
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" x2="20" y1="19" y2="19" />
    </svg>
  )
}

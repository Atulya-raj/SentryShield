"use client"

import { useState } from "react"
import { Shield, Zap, Skull, Activity, Terminal, Crosshair, Cpu, Wifi } from "lucide-react"
import { useAppStore } from "@/store/useAppStore"
import { Button } from "@/components/ui/button"

const ATTACKS = [
  {
    id: "ddos",
    name: "Volumetric DDoS Attack",
    description: "Simulates a massive influx of TCP SYN requests attempting to overwhelm the selected network gateway.",
    icon: Zap,
    risk: "High",
    color: "bg-orange-500"
  },
  {
    id: "mitm",
    name: "Sensor Data MITM Spoofing",
    description: "Attempts to intercept and maliciously alter telemetry data between ICS sensors and the central switch.",
    icon: Wifi,
    risk: "Critical",
    color: "bg-red-500"
  },
  {
    id: "plc_tamper",
    name: "PLC Logic Tampering",
    description: "Simulates an unauthorized firmware rewrite targeting industrial Programmable Logic Controllers.",
    icon: Cpu,
    risk: "Critical",
    color: "bg-rose-600"
  },
  {
    id: "ransomware",
    name: "Ransomware Payload Drop",
    description: "Executes a mock payload simulating lateral movement and unauthorized encryption attempts on a node.",
    icon: Skull,
    risk: "Extreme",
    color: "bg-purple-600"
  }
]

export default function AttacksPage() {
  const { hardware } = useAppStore()
  const [selectedTarget, setSelectedTarget] = useState<string>("all")
  const [simulationState, setSimulationState] = useState<{
    active: boolean;
    attackId: string | null;
    logs: string[];
    completed: boolean;
    metrics: any | null;
  }>({ active: false, attackId: null, logs: [], completed: false, metrics: null })

  const runSimulation = (attackId: string) => {
    setSimulationState({ active: true, attackId, logs: ["Initiating sequence..."], completed: false, metrics: null })
    
    let step = 0;
    const steps = [
      `Target locked: ${selectedTarget === 'all' ? 'Entire Grid Subnet' : hardware.find(h => h.id === selectedTarget)?.name || 'Unknown'}`,
      `Deploying ${ATTACKS.find(a => a.id === attackId)?.name} payload...`,
      "Bypassing perimeter firewalls (simulated)...",
      "Injecting malicious packets...",
      "[ALERT] Lumen Grid Security AI detected anomalous signature.",
      "Engaging automated counter-measures...",
      "Isolating compromised subnet...",
      "Threat neutralized. System integrity maintained."
    ];

    const interval = setInterval(() => {
      if (step < steps.length) {
        setSimulationState(prev => ({
          ...prev,
          logs: [...prev.logs, steps[step]]
        }))
        step++;
      } else {
        setSimulationState(prev => ({ 
          ...prev, 
          completed: true,
          metrics: {
            detectionTime: Math.floor(Math.random() * 40 + 5) + " ms",
            impactRadius: selectedTarget === "all" ? "0 Nodes (Intercepted at Gateway)" : "Contained to isolated segment",
            recoveryTime: attackId === "ransomware" ? "Manual Admin Intervention Advised" : "Automatic (<2s MTTR)",
            relayBehavior: attackId === "plc_tamper" ? "Secondary Relay Tripped Safely" : "Operated exactly on schedule",
            estimatorIntegrity: attackId === "mitm" ? "Caught False Data Injection" : "Verified Nominal Signals",
          }
        }))
        clearInterval(interval)
      }
    }, 800)
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center justify-between bg-white/40 p-4 sm:p-5 lg:p-6 rounded-[24px] lg:rounded-[32px] border border-white/60 backdrop-blur-md">
        <div className="flex items-center gap-3 lg:gap-4">
          <div className="bg-red-500/10 p-2.5 lg:p-3.5 rounded-xl lg:rounded-2xl">
            <Crosshair className="w-6 h-6 lg:w-8 lg:h-8 text-red-500" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">Attacking Simulation</h2>
            <p className="text-slate-500 font-medium text-xs sm:text-sm">Run controlled penetration tests to verify hardware resilience.</p>
          </div>
        </div>
      </div>

      <div className="bg-primary/5 border border-primary/20 rounded-[24px] p-6 lg:p-8 flex flex-col md:flex-row gap-6 items-start lg:items-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex-1 space-y-4">
          <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Cpu className="w-6 h-6 text-primary" /> Why Hardware-in-the-Loop (HIL) is Critical
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed max-w-4xl">
            Purely software simulations can't fully capture the <strong>timing behavior of real protection relays</strong> (where operate times in milliseconds matter), the exact <strong>firmware quirks</strong> specific to a vendor's Intelligent Electronic Device (IED), or test real <strong>analog signal fidelity</strong>. By utilizing HIL simulation, Lumen combines the extreme safety of an isolated mock software test with the 1:1 realism of actual physical hardware responses to edge-case inputs.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Col: Target & Attacks */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6 rounded-[32px]">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" /> Select Target Node
            </h3>
            <select 
              value={selectedTarget}
              onChange={(e) => setSelectedTarget(e.target.value)}
              className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-primary/20"
              disabled={simulationState.active}
            >
              <option value="all">All Available Grid Nodes (Global Test)</option>
              {hardware.map(h => (
                <option key={h.id} value={h.id}>{h.name} ({h.type}) - {h.ipAddress}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ATTACKS.map(attack => (
              <div key={attack.id} className="glass-panel p-6 rounded-[32px] group hover:border-red-200 hover:shadow-lg hover:shadow-red-500/5 transition-all">
                 <div className="flex justify-between items-start mb-4">
                   <div className={`p-3 rounded-2xl text-white ${attack.color} shadow-sm`}>
                     <attack.icon className="w-6 h-6" />
                   </div>
                   <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-slate-100 text-slate-600`}>
                     {attack.risk} Risk
                   </span>
                 </div>
                 <h4 className="text-lg font-extrabold text-slate-900 mb-2">{attack.name}</h4>
                 <p className="text-xs font-medium text-slate-500 mb-6 min-h-[60px]">{attack.description}</p>
                 <Button 
                   onClick={() => runSimulation(attack.id)}
                   disabled={simulationState.active}
                   className="w-full h-12 bg-slate-900 hover:bg-red-600 text-white rounded-xl font-bold transition-all disabled:opacity-50"
                 >
                   Launch Simulation
                 </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: Terminal out */}
        <div className="lg:col-span-1">
          <div className="bg-[#0D1117] rounded-[32px] p-6 h-full min-h-[500px] border border-slate-800 flex flex-col shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 left-0 right-0 h-10 bg-[#161B22] border-b border-slate-800 flex items-center px-4 gap-2">
               <div className="w-3 h-3 rounded-full bg-red-500"></div>
               <div className="w-3 h-3 rounded-full bg-amber-500"></div>
               <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
               <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-4">Lumen Attack Terminal</span>
             </div>
             
             <div className="mt-8 flex-1 overflow-y-auto space-y-2 font-mono text-sm pt-4">
               {!simulationState.active && simulationState.logs.length === 0 && (
                 <p className="text-slate-500 italic">No active simulation. Awaiting command...</p>
               )}
               {simulationState.logs.map((log, i) => (
                 <div key={i} className={`flex items-start gap-2 ${log?.includes('[ALERT]') ? 'text-orange-400' : log?.includes('neutralized') ? 'text-emerald-400 font-bold' : 'text-slate-300'}`}>
                   <span className="text-slate-600 block mt-0.5">{'>'}</span>
                   <span>{log || ""}</span>
                 </div>
               ))}
               {simulationState.active && !simulationState.completed && (
                 <div className="flex items-center gap-2 text-slate-400">
                   <span className="text-slate-600">{'>'}</span>
                   <Terminal className="w-4 h-4 animate-pulse" />
                 </div>
               )}
             </div>

             {simulationState.completed && simulationState.metrics && (
               <div className="mt-8 pt-6 border-t border-slate-800 animate-in fade-in slide-in-from-bottom-4 duration-500">
                 <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Post-Simulation Evaluation Metrics</h4>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                   <div className="bg-white/5 p-3 rounded-xl border border-white/10 shadow-inner">
                     <span className="text-[9px] text-slate-500 uppercase font-black block mb-1">Detection Time</span>
                     <span className="text-sm font-bold text-emerald-400">{simulationState.metrics.detectionTime}</span>
                   </div>
                   <div className="bg-white/5 p-3 rounded-xl border border-white/10 shadow-inner">
                     <span className="text-[9px] text-slate-500 uppercase font-black block mb-1">Impact Radius</span>
                     <span className="text-sm font-bold text-white">{simulationState.metrics.impactRadius}</span>
                   </div>
                   <div className="bg-white/5 p-3 rounded-xl border border-white/10 shadow-inner">
                     <span className="text-[9px] text-slate-500 uppercase font-black block mb-1">Recovery (MTTR)</span>
                     <span className="text-sm font-bold text-white">{simulationState.metrics.recoveryTime}</span>
                   </div>
                   <div className="bg-white/5 p-3 rounded-xl border border-white/10 shadow-inner">
                     <span className="text-[9px] text-slate-500 uppercase font-black block mb-1">Relay Behavior</span>
                     <span className="text-sm font-bold text-white">{simulationState.metrics.relayBehavior}</span>
                   </div>
                   <div className="bg-white/5 p-3 rounded-xl border border-white/10 shadow-inner sm:col-span-2">
                     <span className="text-[9px] text-slate-500 uppercase font-black block mb-1">State Estimator Integrity</span>
                     <span className="text-sm font-bold text-white">{simulationState.metrics.estimatorIntegrity}</span>
                   </div>
                 </div>

                 <Button 
                   onClick={() => setSimulationState({ active: false, attackId: null, logs: [], completed: false, metrics: null })}
                   variant="outline" 
                   className="w-full h-12 bg-white/5 border-white/10 hover:bg-white/10 text-white rounded-xl font-bold transition-all"
                 >
                   Clear Terminal Window
                 </Button>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  )
}

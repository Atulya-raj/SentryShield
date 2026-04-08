"use client"
import { useAppStore } from "@/store/useAppStore"
import { Shield, Settings2, Fingerprint, Key, HardHat } from "lucide-react"

export default function SettingsPage() {
  const { gridMode, setGridMode } = useAppStore()

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500 pb-12">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">System Settings</h2>
        <p className="text-slate-500 text-sm mt-1">Configure your Lumen Power Grid parameters and integrations.</p>
      </div>

      <div className="glass-panel p-2 rounded-3xl divide-y divide-slate-100">
        
        {/* Module 1: Ops Mode */}
        <section className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-slate-100 rounded-lg"><Settings2 className="w-5 h-5 text-slate-600" /></div>
            <h3 className="text-lg font-semibold text-slate-800">Operational Configuration</h3>
          </div>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-800 flex items-center gap-2">Maintenance Ops <HardHat className="w-4 h-4 text-orange-500" /></p>
                <p className="text-xs text-slate-500 max-w-sm">Enable custom contractor access, adjust perimeter alarm delays, and enforce strict ID verification.</p>
              </div>
              <button 
                onClick={() => setGridMode(gridMode === 'maintenance' ? 'standard' : 'maintenance')}
                className={`w-12 h-6 rounded-full border-2 border-transparent relative inline-flex items-center cursor-pointer transition-colors ${gridMode === 'maintenance' ? 'bg-primary' : 'bg-slate-200'}`}
              >
                <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${gridMode === 'maintenance' ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-red-600 flex items-center gap-2">Total Lockdown <Shield className="w-4 h-4 text-red-600" /></p>
                <p className="text-xs text-slate-500 max-w-sm">Immediately revoke all external access tokens, engage automated heavy blast doors, limit entry to top-tier Admin personnel.</p>
              </div>
              <button 
                onClick={() => setGridMode(gridMode === 'lockdown' ? 'standard' : 'lockdown')}
                className={`w-12 h-6 rounded-full border-2 border-transparent relative inline-flex items-center cursor-pointer transition-colors ${gridMode === 'lockdown' ? 'bg-red-500' : 'bg-slate-200'}`}
              >
                <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${gridMode === 'lockdown' ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          </div>
        </section>

        {/* Module 2: Monitoring */}
        <section className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-slate-100 rounded-lg"><Shield className="w-5 h-5 text-slate-600" /></div>
            <h3 className="text-lg font-semibold text-slate-800">SCADA & Threat Monitoring</h3>
          </div>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-800">Adaptive ML Anomaly Detection</p>
                <p className="text-xs text-slate-500 max-w-sm">Automatically increase threat sensitivity during off-peak power grid load.</p>
              </div>
              <div className="w-12 h-6 bg-primary rounded-full relative inline-flex items-center cursor-pointer">
                <span className="translate-x-6 inline-block w-4 h-4 transform bg-white rounded-full" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-800">Night Vision Drone Analytics</p>
                <p className="text-xs text-slate-500">Run enhanced ML models in low-light conditions for exterior perimeter cameras.</p>
              </div>
              <div className="w-12 h-6 bg-slate-200 rounded-full relative inline-flex items-center cursor-pointer">
                <span className="translate-x-1 inline-block w-4 h-4 transform bg-white rounded-full" />
              </div>
            </div>
          </div>
        </section>

        {/* Module 3: Notifications */}
        <section className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-slate-100 rounded-lg"><Key className="w-5 h-5 text-slate-600" /></div>
            <h3 className="text-lg font-semibold text-slate-800">Dispatch Notifications</h3>
          </div>
          <div className="space-y-4">
            {['Critical Substation Intrusions', 'Unknown Facial Detections (Perimeter)', 'Transformer Array Offline Warnings', 'Maintenance Crew Checkout Reminders'].map((item, i) => (
              <label key={i} className="flex items-center gap-3 cursor-pointer p-2 hover:bg-slate-50 rounded-lg -mx-2">
                <input type="checkbox" defaultChecked={i < 2} className="w-4 h-4 text-primary rounded border-slate-300 focus:ring-primary" />
                <span className="text-sm font-medium text-slate-700">{item}</span>
              </label>
            ))}
          </div>
        </section>

        {/* Extra Settings Sections Stubbed */}
        <div className="p-6 text-center text-slate-400 text-sm">
          More granular camera PTZ controls and SIEM integrations available via admin portal.
        </div>
      </div>
    </div>
  )
}

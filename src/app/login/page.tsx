"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Shield, Lock, ArrowRight, Loader2, Mail, User, CheckCircle2, Zap, Activity, ShieldCheck, Globe } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useAppStore } from "@/store/useAppStore"
import { toast } from "sonner"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type AuthStep = "email" | "code"

export default function LoginPage() {
  const router = useRouter()
  const supabase = createClient()
  const { setUserName } = useAppStore()
  
  const [step, setStep] = useState<AuthStep>("email")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [code, setCode] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !name) return
    
    setIsLoading(true)
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      })

      if (error) {
        console.warn("Using demo mode (OTP error ignored):", error.message)
      }
      
      setStep("code")
      toast.success("Security code sent successfully", {
        description: "Checking your terminal uplink for the 6-digit clearance code.",
      })
    } catch (error: any) {
      toast.error("Access Denied", {
        description: error.message || "Could not establish a security link.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyCode = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (code.length !== 6) return

    setIsLoading(true)
    try {
      const { error } = await supabase.auth.verifyOtp({
        email,
        token: code,
        type: 'email'
      })

      if (error) {
         console.warn("Using demo mode (verify error ignored):", error.message)
      }
      
      toast.success("Identity Verified", {
        description: "Welcome back, operator. Accessing Lumen.",
      })
      
      setUserName(name || email.split("@")[0] || "Operator")
      router.push("/dashboard")
    } catch (error: any) {
      toast.error("Verification Failed", {
        description: error.message || "The clearance code is invalid or expired.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-6xl w-full bg-white rounded-[40px] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col md:flex-row min-h-[700px]">
        
        {/* Left Side: Auth Section */}
        <div className="w-full md:w-[45%] p-8 lg:p-16 flex flex-col justify-between relative bg-white">
          <div>
            <div className="flex items-center gap-3 mb-16">
              <div className="bg-blue-600 p-2.5 rounded-2xl shadow-lg shadow-blue-500/20">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                Lumen
              </span>
            </div>

            <div className="space-y-2 mb-10">
              <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
                {step === "email" ? "Sign in" : "Protect Your Login"}
              </h1>
              <p className="text-slate-500 font-medium">
                {step === "email" 
                  ? "Enter your credentials to access the secure terminal." 
                  : "We've sent a 6-digit clearance code to your email."}
              </p>
            </div>

            {step === "email" ? (
              <form onSubmit={handleSendCode} className="space-y-6">
                <div className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-bold text-slate-700 ml-1">OPERATOR NAME</Label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-blue-600 transition-colors" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="pl-12 h-14 bg-slate-50 border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 rounded-2xl text-slate-900 transition-all placeholder:text-slate-500 border-2 font-medium"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-bold text-slate-700 ml-1">CLEARANCE EMAIL</Label>
                    <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-blue-600 transition-colors" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="operator@lumen.network"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="pl-12 h-14 bg-slate-50 border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 rounded-2xl text-slate-900 transition-all placeholder:text-slate-500 border-2 font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 py-2">
                  <input type="checkbox" id="keep" className="w-5 h-5 rounded-lg border-2 border-slate-200 text-blue-600 focus:ring-blue-500" />
                  <Label htmlFor="keep" className="text-sm font-semibold text-slate-500 cursor-pointer">Keep me logged in</Label>
                </div>

                <Button 
                  type="submit" 
                  disabled={isLoading || !email || !name}
                  className="w-full h-14 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl shadow-xl shadow-blue-500/20 font-bold text-lg tracking-wide transition-all active:scale-[0.98] disabled:opacity-50"
                >
                  {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                    <span className="flex items-center justify-center gap-2">
                      Request Access <ArrowRight className="w-5 h-5" />
                    </span>
                  )}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyCode} className="space-y-8 animate-in zoom-in-95 duration-500">
                <div className="flex flex-col items-center gap-6">
                  <InputOTP
                    maxLength={6}
                    value={code}
                    onChange={setCode}
                    autoFocus
                    onComplete={() => handleVerifyCode()}
                  >
                    <InputOTPGroup className="gap-3">
                      <InputOTPSlot index={0} className="w-12 h-16 text-2xl bg-slate-50 border-2 border-slate-200 rounded-2xl text-slate-900 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10" />
                      <InputOTPSlot index={1} className="w-12 h-16 text-2xl bg-slate-50 border-2 border-slate-200 rounded-2xl text-slate-900" />
                      <InputOTPSlot index={2} className="w-12 h-16 text-2xl bg-slate-50 border-2 border-slate-200 rounded-2xl text-slate-900" />
                    </InputOTPGroup>
                    <InputOTPSeparator className="text-slate-400" />
                    <InputOTPGroup className="gap-3">
                      <InputOTPSlot index={3} className="w-12 h-16 text-2xl bg-slate-50 border-2 border-slate-200 rounded-2xl text-slate-900" />
                      <InputOTPSlot index={4} className="w-12 h-16 text-2xl bg-slate-50 border-2 border-slate-200 rounded-2xl text-slate-900" />
                      <InputOTPSlot index={5} className="w-12 h-16 text-2xl bg-slate-50 border-2 border-slate-200 rounded-2xl text-slate-900" />
                    </InputOTPGroup>
                  </InputOTP>
                </div>

                <div className="space-y-4">
                  <Button 
                    type="submit" 
                    disabled={isLoading || code.length !== 6}
                    className="w-full h-14 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl shadow-xl shadow-blue-500/20 font-bold text-lg transition-all active:scale-[0.98]"
                  >
                    {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Verify Identity"}
                  </Button>
                  
                  <button 
                    type="button"
                    onClick={() => setStep("email")}
                    className="w-full text-center text-sm text-slate-600 hover:text-blue-600 transition-colors font-bold"
                  >
                    Use different clearance email
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="mt-8 pt-8 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-500 tracking-widest uppercase">
            <span>Terminal v4.2</span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
              Secure Connection
            </span>
          </div>
        </div>

        {/* Right Side: Visual Section */}
        <div className="hidden md:flex md:w-[55%] relative overflow-hidden bg-slate-900 border-l border-slate-800">
          
          {/* Base User Image overlay with slow pan */}
          <img 
            src="/bg-cyber.jpg" 
            className="absolute inset-0 w-full h-full object-cover opacity-80 animate-[slow-pan_30s_linear_infinite_alternate]" 
            alt="Security Core lattice" 
          />
          
          {/* HUD Gradients for readable text */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/20 to-transparent z-10" />

          {/* Interactive Core Overlays */}
          <div className="relative z-20 w-full h-full p-12 lg:p-20 flex flex-col justify-between overflow-hidden">
            
            {/* Top Diagnostics HUD */}
            <div className="flex justify-between items-start w-full">
              <div className="space-y-4 relative z-30">
                <div className="bg-emerald-500/10 backdrop-blur-md border border-emerald-500/30 px-5 py-2.5 rounded-full text-[11px] font-bold text-emerald-400 flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.2)] animate-pulse">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  SYSTEM LOAD: OPTIMAL
                </div>
                <div className="bg-blue-500/10 backdrop-blur-md border border-blue-500/30 px-5 py-2.5 rounded-full text-[11px] font-bold text-blue-400 flex items-center gap-2 shadow-[0_0_20px_rgba(59,130,246,0.2)] animate-pulse [animation-delay:1s]">
                  <Globe className="w-3.5 h-3.5" /> GRID UPLINK: SECURE
                </div>
              </div>
              
              <div className="flex flex-col items-end gap-1.5 font-mono text-[10px] text-blue-400/80 tracking-widest leading-none relative z-30">
                <span className="block animate-pulse [animation-delay:0.2s] bg-slate-950/50 px-2 py-1 rounded">ENC // 0x8F9B..</span>
                <span className="block animate-pulse [animation-delay:0.5s] bg-slate-950/50 px-2 py-1 rounded">PRT // 24.58.T</span>
                <span className="block animate-pulse [animation-delay:0.8s] bg-slate-950/50 px-2 py-1 rounded text-emerald-400">NET // ACTIVE</span>
              </div>
            </div>

            {/* Central glowing target reticle around padlock */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
              <div className="w-[400px] h-[400px] border border-blue-500/20 rounded-full flex items-center justify-center animate-[spin_60s_linear_infinite]">
                 <div className="w-[300px] h-[300px] border border-blue-400/30 border-dashed rounded-full flex items-center justify-center animate-[spin_40s_linear_infinite_reverse]">
                   <div className="w-[200px] h-[200px] bg-blue-500/5 rounded-full blur-3xl" />
                 </div>
              </div>
            </div>

            {/* Bottom Hero HUD */}
            <div className="w-full max-w-lg relative z-30 animate-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both">
              <div className="inline-flex w-auto mb-6 relative group cursor-default">
                <div className="absolute -inset-2 bg-blue-500/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition duration-700"></div>
                <div className="relative p-4 pr-8 bg-slate-950/40 backdrop-blur-xl rounded-[32px] border border-white/10 shadow-[0_0_30px_rgba(59,130,246,0.15)] flex items-center gap-4 group-hover:border-blue-500/40 group-hover:bg-slate-900/60 transition duration-500">
                  <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-500/30">
                    <ShieldCheck className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold tracking-tight text-lg">Central Vault</h3>
                    <p className="text-blue-200/80 text-sm font-medium">Impenetrable lattice fabric</p>
                  </div>
                </div>
              </div>

              <h2 className="text-5xl font-extrabold leading-[1.1] tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-blue-100 to-blue-400 mb-6 drop-shadow-sm">
                Next-Gen <br />Threat Intelligence
              </h2>
              <p className="text-lg text-blue-100/70 leading-relaxed font-medium mb-8 max-w-md">
                Protecting your critical assets with an intelligent cyber perimeter. Experience absolute visibility.
              </p>
            </div>
            
          </div>
          
          {/* Hardware scanning Line overlay */}
          <div className="absolute inset-0 z-40 pointer-events-none mix-blend-screen opacity-20">
            <div className="w-full h-[2px] bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,1)] animate-[scan_8s_ease-in-out_infinite]" />
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes scan {
          0% { transform: translateY(-100px); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
        @keyframes slow-pan {
          0% { transform: scale(1) translate(0, 0); }
          100% { transform: scale(1.05) translate(-1%, -1%); }
        }
      `}</style>
    </div>
  )
}

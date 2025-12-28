"use client"

import { HackerBackground } from "@/components/hacker-background"
import { TerminalSection } from "@/components/terminal-section"
import { Navbar } from "@/components/navbar"
import { GlitchText } from "@/components/glitch-text"
import { Github, Youtube, Mail, Code, Cpu, Shield, Send, TerminalIcon, Activity, Zap, Eye } from "lucide-react"

export default function PortfolioPage() {
  return (
    <main className="relative min-h-screen p-4 md:p-12 lg:p-24 overflow-x-hidden pt-24" id="top">
      <Navbar />
      <HackerBackground />
      <div className="scanline" />

      <div className="mx-auto max-w-4xl">
        {/* Header / Identity */}
        <header className="mb-12">
          <div className="inline-block border-l-4 border-primary pl-4 mb-2">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-glow">
              <GlitchText text="MANSUR NISHONBOYEV" />
            </h1>
            <p className="text-primary font-mono tracking-[0.2em] mt-2">SYSTEMS ARCHITECT & FRONTEND INFILTRATOR</p>
          </div>
          <div className="flex gap-4 mt-6">
            <a href="https://www.youtube.com/@Beckenddeveloper" className="hover:text-primary transition-colors">
              .<Youtube size={20} />
            </a>
            <a href="https://github.com/mansur-stack" className="hover:text-primary transition-colors">
              .<Github size={20} />
            </a>
            <a href="mailto:contact@mansur.dev" className="hover:text-primary transition-colors">
              .<Mail size={20} />
            </a>
          </div>
        </header>

        {/* Access Log / Intro */}
        <TerminalSection title="SYSTEM_INIT" delay={0.2}>
          <p className="mb-4 text-primary">
            [SYS] ACCESS GRANTED. USER: MANSUR_NISHONBOYEV <br />
            [SYS] DEPLOYING PERSONAL_DATA_MODULE...
          </p>
          <p className="text-foreground/80">
            Mening ismim Mansur Nishonboyev. Men zamonaviy veb-texnologiyalar bilan ishlovchi Frontend / Web
            dasturchiman. Asosiy maqsadim — foydalanuvchi uchun qulay, tezkor, responsive va estetik jihatdan mukammal
            veb-saytlar yaratishdir. Har bir loyihada dizayn va funksionallik uyg‘unligiga alohida e’tibor beraman.
          </p>
        </TerminalSection>

        {/* Surveillance */}
        <section id="surveillance" className="mb-8 scroll-mt-24">
          <TerminalSection title="REAL_TIME_SURVEILLANCE" delay={0.7}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "UPTIME", value: "99.9%", icon: Activity },
                { label: "THREAT_LVL", value: "LOW", icon: Shield },
                { label: "PACKETS", value: "1,402", icon: Zap },
                { label: "NODES", value: "8", icon: Eye },
              ].map((stat, i) => (
                <div key={i} className="border border-primary/20 p-3 bg-primary/5 flex flex-col items-center gap-1">
                  <stat.icon size={16} className="text-primary mb-1" />
                  <span className="text-[10px] text-primary/40 tracking-widest">{stat.label}</span>
                  <span className="text-sm font-bold">{stat.value}</span>
                </div>
              ))}
            </div>
          </TerminalSection>
        </section>

        {/* New: Security Audit Logs */}
        <section id="audit" className="mb-8">
          <TerminalSection title="SECURITY_AUDIT_LOGS" delay={0.9}>
            <div className="space-y-2 font-mono text-[10px] overflow-hidden h-32 relative">
              <div className="animate-scroll-y flex flex-col gap-1">
                <p className="text-green-500/80">[OK] FIREWALL_BYPASS_ATTEMPT_BLOCKED: IP 192.168.1.104</p>
                <p className="text-primary">[INFO] PORT_SCANNING_DETECTED... STEALTH_MODE_ACTIVE</p>
                <p className="text-yellow-500/80">[WARN] UNRECOGNIZED_DEVICE_CONNECTED: DEVICE_ID_8832</p>
                <p className="text-primary">[INFO] DEPLOYING_ENCRYPTION_LAYERS_VERSION_4.0.2</p>
                <p className="text-green-500/80">[OK] DATA_INTEGRITY_CHECK_COMPLETED: 100% SECURE</p>
                <p className="text-primary">[INFO] REFRESHING_BIOMETRIC_HANDSHAKE_TOKENS</p>
                <p className="text-red-500/80">[CRIT] BRUTE_FORCE_ATTEMPT_DETECTED: LOGIN_NODE_ALPHA</p>
                <p className="text-green-500/80">[OK] COUNTER_SURVEILLANCE_ENABLED</p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
            </div>
          </TerminalSection>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Skills / Arsenal */}
          <section id="arsenal" className="scroll-mt-24">
            <TerminalSection title="ARSENAL" delay={0.4}>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Code className="text-primary" size={18} />
                  <span className="font-bold">CORE_TECH:</span>
                  <span className="text-xs text-primary/60">HTML5, CSS3, JAVASCRIPT_ES6+</span>
                </div>
                <div className="flex items-center gap-3">
                  <Cpu className="text-primary" size={18} />
                  <span className="font-bold">FRAMEWORKS:</span>
                  <span className="text-xs text-primary/60">REACT.JS, NEXT.JS, TAILWIND_CSS</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="text-primary" size={18} />
                  <span className="font-bold">ARCHITECTURE:</span>
                  <span className="text-xs text-primary/60">CLEAN_CODE, MOBILE_FIRST, UX_OPTIMIZED</span>
                </div>
                <div className="mt-4 pt-4 border-t border-primary/20">
                  <p className="text-xs opacity-60">
                    // O‘qituvchilik faoliyati menga bilimlarimni mustahkamlash, mas’uliyatli bo‘lish va doimiy
                    rivojlanishda bo‘lishga yordam beradi.
                  </p>
                </div>
              </div>
            </TerminalSection>
          </section>

          {/* Education / Intel Gathering */}
          <section id="intel" className="scroll-mt-24">
            <TerminalSection title="INTEL_GATHERING" delay={0.6}>
              <div className="space-y-6">
                <div>
                  <h3 className="text-primary font-bold">ALI ACADEMY</h3>
                  <p className="text-xs text-primary/60 italic">Current Node - Student & Mentor</p>
                  <p className="mt-2 text-xs">
                    Kompyuter savodxonligi, frontend va full-stack dasturlash yo‘nalishlarida bilim ulashaman.
                  </p>
                </div>
                <div>
                  <h3 className="text-primary font-bold">YOUTUBE (IT_Impulse_code)</h3>
                  <p className="text-xs text-primary/60 italic">Content Deployment</p>
                  <p className="mt-2 text-xs">
                    Ta’limiy va texnologik kontentlar yaratish orqali yoshlarni IT sohasiga qiziqtirish.
                  </p>
                </div>
              </div>
            </TerminalSection>
          </section>
        </div>

        {/* Experience / Missions */}
        <section id="missions" className="scroll-mt-24">
          <TerminalSection title="MISSION_LOG" delay={0.8}>
            <div className="space-y-8">
              <div className="relative pl-6 border-l border-primary/30">
                <div className="absolute -left-1.5 top-0 h-3 w-3 rounded-full bg-primary" />
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <h4 className="font-bold text-lg">FRONTEND INSTRUCTOR @ ALI ACADEMY</h4>
                  <span className="text-xs bg-primary/20 px-2 py-0.5 border border-primary/30">PRESENT</span>
                </div>
                <p className="mt-2 text-sm opacity-80">
                  Frontend va IT mutaxassisligi yo‘nalishlarida dars berish, real loyihalarda interfeyslar yaratish.
                </p>
              </div>

              <div className="relative pl-6 border-l border-primary/30">
                <div className="absolute -left-1.5 top-0 h-3 w-3 rounded-full bg-primary/50" />
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <h4 className="font-bold text-lg">CONTENT CREATOR @ IT Impulse</h4>
                  <span className="text-xs bg-primary/10 px-2 py-0.5 border border-primary/30">IT olami</span>
                </div>
                <p className="mt-2 text-sm opacity-80">IT o‘quv qo‘llanmalari va texnologik sharhlar tayyorlash.</p>
              </div>
            </div>
          </TerminalSection>
        </section>

        {/* Establish Connection section for the user contact */}
        <section id="contact" className="mt-12">
          <TerminalSection title="ESTABLISH_CONNECTION" delay={1.0}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <p className="text-primary/80">
                  [SYS] INITIATING DIRECT_COMMUNICATION_PROTOCOL... <br />
                  Siz bilan hamkorlik qilishga tayyorman. Aloqaga chiqish uchun quyidagi terminaldan foydalaning.
                </p>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3 group">
                    <Mail size={16} className="text-primary" />
                    <span className="text-xs group-hover:text-primary transition-colors cursor-pointer tracking-wider">
                      contact@mansur.dev
                    </span>
                  </div>
                  <div className="flex items-center gap-3 group">
                    <Send size={16} className="text-primary" />
                    <span className="text-xs group-hover:text-primary transition-colors cursor-pointer tracking-wider">
                      IT Impulse (Telegram)
                    </span>
                  </div>
                </div>
              </div>
              <div className="border border-primary/20 p-4 bg-primary/5">
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] text-primary/40 tracking-widest uppercase">Input_Identity</label>
                    <input
                      type="text"
                      placeholder="NAME_OR_UID"
                      className="bg-black border border-primary/30 p-2 text-xs font-mono focus:border-primary outline-none transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] text-primary/40 tracking-widest uppercase">Input_Message</label>
                    <textarea
                      placeholder="TRANSMISSION_CONTENT"
                      rows={3}
                      className="bg-black border border-primary/30 p-2 text-xs font-mono focus:border-primary outline-none transition-all resize-none"
                    />
                  </div>
                  <button className="w-full py-2 bg-primary text-black font-bold text-xs tracking-[0.3em] uppercase hover:bg-white transition-all border-glow flex items-center justify-center gap-2">
                    <TerminalIcon size={14} />
                    SEND_PACKET
                  </button>
                </form>
              </div>
            </div>
          </TerminalSection>
        </section>

        {/* Footer */}
        <footer className="text-center py-12 border-t border-primary/10 mt-12">
          <p className="font-mono text-[10px] tracking-[0.5em] text-primary/40 uppercase">
            End of Line // Mansur Nishonboyev © 2025
          </p>
          <div className="mt-4 animate-pulse flex justify-center items-center gap-2">
            <div className="h-1 w-1 bg-primary rounded-full" />
            <span className="text-[10px] text-primary/60">SYSTEM STATUS: OPTIMAL</span>
          </div>
        </footer>
      </div>
    </main>
  )
}

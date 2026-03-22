'use client'
import { useState } from 'react'
import AnimateIn from '@/components/ui/AnimateIn'

const CONTENT = {
  badge: 'Now in public beta',
  headline: 'Streamline finance. Unlock faster access',
  highlight: 'to financial services.',
  subline: 'Shortcut combines automation, data intelligence, and user-centric design to reduce friction in financial processes and unlock faster access to digital payments, lending, and financial management.',
  cta: { label: 'Get Started', href: '#contact' },
  secondary: { label: 'Learn more', href: '#services' },
  features: ['No credit card required', 'SOC 2 compliant', '24/7 support'],
  stats: [
    { value: '$50M+', label: 'Processed' },
    { value: '10k+', label: 'Users' },
    { value: '<100ms', label: 'Avg latency' },
  ],
  trustedBy: [
    { name: 'Stripe', abbr: 'STRIPE' },
    { name: 'Plaid', abbr: 'PLAID' },
    { name: 'Shopify', abbr: 'SHOP' },
    { name: 'Square', abbr: 'SQ' },
    { name: 'Brex', abbr: 'BREX' },
  ],
}

export default function Hero() {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#080810] pt-nav"
    >
      {/* Full ambient glow system */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        {/* Primary brand glow orb */}
        <div className="absolute top-[-15%] left-[-10%] w-[700px] h-[700px] rounded-full bg-brand-500/12 blur-[200px] animate-pulse" />
        {/* Secondary accent orb */}
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-brand-400/10 blur-[160px] animate-pulse [animation-delay:2s]" />
        {/* Subtle dot grid with fade */}
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.18) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)',
          }}
        />
        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '256px 256px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-section">

          {/* Left — copy */}
          <div>
            <AnimateIn delay={0}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-pill border border-brand-500/30 bg-brand-500/10 text-xs font-body text-brand-400 mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
                {CONTENT.badge}
              </div>
            </AnimateIn>

            <AnimateIn delay={80}>
              <h1 className="font-heading font-black text-[clamp(3rem,6vw,5.5rem)] leading-[0.93] tracking-[-0.04em] text-content-primary mb-6">
                {CONTENT.headline}{' '}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 via-brand-300 to-brand-400 bg-[length:200%_auto] animate-shimmer">
                  {CONTENT.highlight}
                </span>
              </h1>
            </AnimateIn>

            <AnimateIn delay={160}>
              <p className="text-xl text-content-secondary mb-8 leading-relaxed max-w-lg font-light">
                {CONTENT.subline}
              </p>
            </AnimateIn>

            <AnimateIn delay={240}>
              <div className="flex flex-col sm:flex-row items-start gap-4 mb-10">
                {/* CTA with glow */}
                <div className="relative">
                  <div className="absolute inset-0 bg-brand-500/35 blur-2xl rounded-pill scale-110 pointer-events-none" />
                  <a
                    href={CONTENT.cta.href}
                    className="relative z-10 px-8 py-4 font-body font-medium bg-brand-500 text-content-inverse rounded-pill hover:bg-brand-600 hover:shadow-glow transition-all duration-300 active:scale-[0.97]"
                  >
                    {CONTENT.cta.label}
                  </a>
                </div>
                <a
                  href={CONTENT.secondary.href}
                  className="px-8 py-4 font-body font-medium border border-white/10 text-content-secondary rounded-pill hover:border-brand-500/50 hover:text-brand-400 transition-all duration-300"
                >
                  {CONTENT.secondary.label} →
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                {CONTENT.features.map(f => (
                  <span key={f} className="flex items-center gap-1.5 text-sm text-content-muted">
                    <span className="text-brand-500">✓</span> {f}
                  </span>
                ))}
              </div>
            </AnimateIn>

            {/* Stats row */}
            <AnimateIn delay={320}>
              <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/8">
                {CONTENT.stats.map(s => (
                  <div key={s.label} className="relative">
                    {/* Giant background number */}
                    <span className="absolute -top-6 -left-2 font-heading font-black text-[4rem] text-brand-500/[0.06] leading-none select-none pointer-events-none">
                      {s.value}
                    </span>
                    <div className="relative">
                      <div className="font-heading font-black text-[2.5rem] text-brand-500 leading-none">{s.value}</div>
                      <div className="text-xs text-content-muted uppercase tracking-widest mt-1">{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>

          {/* Right — financial dashboard mockup */}
          <AnimateIn delay={120} animation="scale-in" className="hidden lg:block relative">
            <div className="relative">
              {/* Glow behind card */}
              <div className="absolute -inset-6 bg-brand-500/12 blur-[80px] rounded-card-lg pointer-events-none" />

              {/* Main dashboard card */}
              <div className="relative rounded-card-lg border border-white/8 bg-white/[0.03] backdrop-blur-sm shadow-card-xl overflow-hidden">
                {/* Top accent line */}
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />

                {/* Window chrome */}
                <div className="flex items-center gap-2 px-5 py-4 border-b border-white/8 bg-white/[0.02]">
                  <span className="w-3 h-3 rounded-full bg-red-500/50" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <span className="w-3 h-3 rounded-full bg-green-500/50" />
                  <span className="ml-4 text-xs font-mono text-content-muted">dashboard.shortcut.finance</span>
                  <button
                    onClick={handleCopy}
                    className="ml-auto text-xs font-mono text-content-muted hover:text-brand-400 transition-colors duration-200"
                  >
                    {copied ? 'copied!' : 'copy'}
                  </button>
                </div>

                {/* Dashboard content */}
                <div className="p-6 space-y-4">
                  {/* Metrics row */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: 'Total Volume', value: '$2.4M', trend: '+12%', positive: true },
                      { label: 'Transactions', value: '8,234', trend: '+8%', positive: true },
                      { label: 'Active Loans', value: '1,247', trend: '-3%', positive: false },
                    ].map(m => (
                      <div key={m.label} className="group relative rounded-xl bg-white/[0.03] border border-white/5 p-4 hover:border-brand-500/20 hover:bg-white/[0.05] transition-all duration-300">
                        {/* Top accent on hover */}
                        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/0 to-transparent group-hover:via-brand-500/40 transition-all duration-300" />
                        <div className="text-xs text-content-muted mb-1">{m.label}</div>
                        <div className="font-heading font-bold text-content-primary text-xl">{m.value}</div>
                        <div className={`text-xs mt-1 ${m.positive ? 'text-green-400' : 'text-content-muted'}`}>{m.trend}</div>
                      </div>
                    ))}
                  </div>

                  {/* Mini chart */}
                  <div className="group relative rounded-xl bg-white/[0.03] border border-white/5 p-4 hover:border-brand-500/20 hover:bg-white/[0.05] transition-all duration-300">
                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/0 to-transparent group-hover:via-brand-500/40 transition-all duration-300" />
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium text-content-primary">Transaction Volume</span>
                      <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded-full flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                        Live
                      </span>
                    </div>
                    <div className="flex items-end gap-1 h-20">
                      {[35,55,42,78,60,95,72,88,65,92,80,100].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-sm transition-all duration-300"
                          style={{
                            height: `${h}%`,
                            background: i === 11
                              ? 'linear-gradient(to top, #6366f1, #818cf8)'
                              : 'linear-gradient(to top, #6366f1/30, #818cf8/30)',
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Recent transactions */}
                  <div className="group relative rounded-xl bg-white/[0.03] border border-white/5 p-4 hover:border-brand-500/20 hover:bg-white/[0.05] transition-all duration-300">
                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/0 to-transparent group-hover:via-brand-500/40 transition-all duration-300" />
                    <div className="text-sm font-medium text-content-primary mb-3">Recent Transactions</div>
                    <div className="space-y-2">
                      {[
                        { id: 'TXN-8472', amount: '+$12,450.00', status: 'Completed', time: '2m ago', positive: true },
                        { id: 'TXN-8471', amount: '-$3,200.00', status: 'Processing', time: '5m ago', positive: false },
                        { id: 'TXN-8470', amount: '+$8,900.00', status: 'Completed', time: '12m ago', positive: true },
                      ].map(tx => (
                        <div key={tx.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                          <div>
                            <div className="text-xs text-content-muted">{tx.id}</div>
                            <div className="text-xs text-content-secondary">{tx.time}</div>
                          </div>
                          <div className="text-right">
                            <div className={`text-sm font-medium ${tx.positive ? 'text-green-400' : 'text-content-primary'}`}>
                              {tx.amount}
                            </div>
                            <div className={`text-xs ${tx.positive ? 'text-green-400/60' : 'text-yellow-400/60'}`}>{tx.status}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating status badge */}
              <div className="absolute -bottom-5 -left-4 flex items-center gap-2 px-4 py-2.5 rounded-pill border border-white/10 bg-white/[0.05] backdrop-blur-sm shadow-card animate-float">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-body text-content-secondary font-medium">All systems operational</span>
              </div>

              {/* Floating metric badge — top right */}
              <div className="absolute -top-3 -right-3 flex items-center gap-2 px-3 py-2.5 rounded-xl border border-white/10 bg-white/[0.06] backdrop-blur-sm shadow-card animate-float [animation-delay:1.5s]">
                <div className="w-7 h-7 rounded-lg bg-brand-500/20 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand-400">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                    <polyline points="17 6 23 6 23 12" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-medium text-content-primary">+$24,350</div>
                  <div className="text-[10px] text-content-muted">Today's earnings</div>
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>

        {/* Trusted by logos */}
        <AnimateIn delay={400}>
          <div className="pb-section relative">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
            <div className="pt-10 flex flex-col sm:flex-row items-center gap-6 sm:gap-12">
              <span className="text-xs text-content-muted uppercase tracking-widest whitespace-nowrap">Trusted by forward-thinking teams</span>
              <div className="flex items-center gap-8 overflow-x-auto no-scrollbar">
                {CONTENT.trustedBy.map(co => (
                  <div key={co.name} className="flex items-center gap-2 opacity-40 hover:opacity-70 transition-opacity duration-200 flex-shrink-0">
                    <div className="w-6 h-6 rounded bg-content-primary/10 flex items-center justify-center">
                      <span className="text-[9px] font-mono font-bold text-content-muted">{co.abbr}</span>
                    </div>
                    <span className="text-sm font-heading font-medium text-content-secondary">{co.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  )
}
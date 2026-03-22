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
  mockupLines: [
    { type: 'comment', text: '// Processing payment request...' },
    { type: 'code', text: 'const result = await payments.process({' },
    { type: 'code', text: '  amount: 5000,' },
    { type: 'code', text: '  currency: "USD",' },
    { type: 'code', text: '  method: "instant"' },
    { type: 'code', text: '})' },
    { type: 'success', text: '✓ Processed in 87ms' },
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
      className="relative min-h-screen flex items-center overflow-hidden bg-surface pt-nav"
    >
      {/* Ambient glow system */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-brand-500/10 blur-[180px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/8 blur-[140px]" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(var(--content-primary) 1px, transparent 1px), linear-gradient(90deg, var(--content-primary) 1px, transparent 1px)', backgroundSize: '64px 64px' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-section w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — copy */}
          <div>
            <AnimateIn delay={0}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-pill border border-brand-500/30 bg-brand-500/8 text-xs font-body text-brand-500 mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse" />
                {CONTENT.badge}
              </div>
            </AnimateIn>

            <AnimateIn delay={80}>
              <h1 className="font-heading font-black text-display-xl md:text-display-2xl text-content-primary leading-tight mb-6">
                {CONTENT.headline}{' '}
                <span className="bg-gradient-to-r from-brand-500 via-accent to-brand-300 bg-clip-text text-transparent">
                  {CONTENT.highlight}
                </span>
              </h1>
            </AnimateIn>

            <AnimateIn delay={160}>
              <p className="text-lg text-content-secondary mb-8 leading-relaxed max-w-lg">
                {CONTENT.subline}
              </p>
            </AnimateIn>

            <AnimateIn delay={240}>
              <div className="flex flex-col sm:flex-row items-start gap-4 mb-10">
                <a
                  href={CONTENT.cta.href}
                  className="px-8 py-4 font-body font-medium bg-brand-500 text-content-inverse rounded-pill hover:bg-brand-700 hover:shadow-glow transition-all ease-expo-out active:scale-[0.97]"
                >
                  {CONTENT.cta.label}
                </a>
                <a
                  href={CONTENT.secondary.href}
                  className="px-8 py-4 font-body font-medium border border-surface-border text-content-muted rounded-pill hover:border-brand-500 hover:text-brand-500 transition-all ease-expo-out"
                >
                  {CONTENT.secondary.label}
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
              <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-surface-border">
                {CONTENT.stats.map(s => (
                  <div key={s.label}>
                    <div className="font-heading font-black text-display-sm text-brand-500">{s.value}</div>
                    <div className="text-xs text-content-muted uppercase tracking-widest mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>

          {/* Right — financial dashboard mockup */}
          <AnimateIn delay={120} className="hidden lg:block">
            <div className="relative">
              {/* Glow behind card */}
              <div className="absolute -inset-4 bg-brand-500/10 blur-[60px] rounded-card-lg" />
              <div className="relative rounded-card-lg border border-surface-border bg-surface-raised shadow-card-xl overflow-hidden">
                {/* Window chrome */}
                <div className="flex items-center gap-2 px-5 py-4 border-b border-surface-border bg-surface">
                  <span className="w-3 h-3 rounded-full bg-red-500/60" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <span className="w-3 h-3 rounded-full bg-green-500/60" />
                  <span className="ml-4 text-xs font-mono text-content-muted">dashboard.shortcut.finance</span>
                  <button
                    onClick={handleCopy}
                    className="ml-auto text-xs font-mono text-content-muted hover:text-brand-500 transition-colors"
                  >
                    {copied ? 'copied!' : 'copy'}
                  </button>
                </div>
                {/* Dashboard content */}
                <div className="p-6 space-y-4">
                  {/* Metrics row */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {[
                      { label: 'Total Volume', value: '$2.4M', trend: '+12%', color: 'text-green-400' },
                      { label: 'Transactions', value: '8,234', trend: '+8%', color: 'text-brand-400' },
                      { label: 'Active Loans', value: '1,247', trend: '-3%', color: 'text-accent-400' },
                    ].map(m => (
                      <div key={m.label} className="rounded-xl bg-surface border border-surface-border p-4">
                        <div className="text-xs text-content-muted mb-1">{m.label}</div>
                        <div className="font-heading font-bold text-content-primary text-xl">{m.value}</div>
                        <div className={`text-xs mt-1 ${m.color}`}>{m.trend}</div>
                      </div>
                    ))}
                  </div>

                  {/* Mini chart */}
                  <div className="rounded-xl bg-surface border border-surface-border p-4">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium text-content-primary">Transaction Volume</span>
                      <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded-full">Live</span>
                    </div>
                    <div className="flex items-end gap-1 h-20">
                      {[35,55,42,78,60,95,72,88,65,92,80,100].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-sm transition-all"
                          style={{
                            height: `${h}%`,
                            background: i === 11
                              ? 'linear-gradient(to top, #0EA5E9, #38bdf8)'
                              : 'linear-gradient(to top, #0EA5E9/40, #38bdf8/40)',
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Recent transactions */}
                  <div className="rounded-xl bg-surface border border-surface-border p-4">
                    <div className="text-sm font-medium text-content-primary mb-3">Recent Transactions</div>
                    <div className="space-y-2">
                      {[
                        { id: 'TXN-8472', amount: '+$12,450.00', status: 'Completed', time: '2m ago' },
                        { id: 'TXN-8471', amount: '-$3,200.00', status: 'Processing', time: '5m ago' },
                        { id: 'TXN-8470', amount: '+$8,900.00', status: 'Completed', time: '12m ago' },
                      ].map(tx => (
                        <div key={tx.id} className="flex items-center justify-between py-2 border-b border-surface-border last:border-0">
                          <div>
                            <div className="text-xs text-content-muted">{tx.id}</div>
                            <div className="text-sm text-content-secondary">{tx.time}</div>
                          </div>
                          <div className="text-right">
                            <div className={`text-sm font-medium ${tx.amount.startsWith('+') ? 'text-green-400' : 'text-content-primary'}`}>
                              {tx.amount}
                            </div>
                            <div className="text-xs text-content-muted">{tx.status}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating status badge */}
              <div className="absolute -bottom-4 -right-4 flex items-center gap-2 px-4 py-2 rounded-pill border border-surface-border bg-surface-raised shadow-card-lg animate-float">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-body text-content-primary font-medium">All systems operational</span>
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  )
}
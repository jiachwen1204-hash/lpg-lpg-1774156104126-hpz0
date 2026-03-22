import AnimateIn from '@/components/ui/AnimateIn'
import { CheckCircle } from 'lucide-react'

interface ValueItem {
  icon: string
  text: string
}

interface StatItem {
  value: string
  label: string
  accent?: boolean
}

const CONTENT = {
  label: 'About Us',
  heading: 'Built for the Future of Finance',
  subheading: 'Streamline finance. Unlock faster access to services.',
  paragraphs: [
    'Shortcut Finance is a technology-driven financial platform focused on streamlining digital payments, lending, and financial management.',
    'By combining automation, data intelligence, and user-centric design, we reduce friction in financial processes and unlock faster access to financial services for businesses and individuals alike.',
  ],
  values: [
    { icon: '⚡', text: 'Automation-first approach that eliminates manual friction' },
    { icon: '🧠', text: 'Data intelligence powering smarter financial decisions' },
    { icon: '🎯', text: 'User-centric design built around real needs' },
    { icon: '🔒', text: 'Enterprise-grade security for complete peace of mind' },
  ] satisfies ValueItem[],
  stats: [
    { value: '99.9%', label: 'Platform Uptime', accent: true },
    { value: '50ms', label: 'Avg. Transaction Speed' },
    { value: '24/7', label: 'Automated Processing' },
  ] satisfies StatItem[],
  cta: { label: 'Get Started', href: '#contact' },
}

export default function About() {
  return (
    <section id="about" className="relative py-section overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-surface" />
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] pointer-events-none"
           style={{
             backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
             backgroundRepeat: 'repeat',
             backgroundSize: '256px 256px',
           }} />
      
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-500/10 blur-[180px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-accent/8 blur-[150px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <AnimateIn direction="left" className="relative">
            <div className="relative">
              {/* Main card */}
              <div className="relative aspect-square max-w-lg mx-auto lg:mx-0">
                <div className="absolute inset-0 rounded-card-lg bg-gradient-to-br from-brand-500/20 to-accent/20" />
                <div className="absolute inset-4 rounded-card-lg border border-surface-border bg-surface-raised overflow-hidden">
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent" />
                  
                  {/* Stats grid */}
                  <div className="relative h-full flex flex-col items-center justify-center p-8">
                    <div className="text-center mb-8">
                      <span className="font-heading font-bold text-[clamp(3rem,8vw,5rem)] leading-none bg-clip-text text-transparent bg-gradient-to-r from-brand-400 via-brand-500 to-accent-400">
                        Shortcut
                      </span>
                      <p className="text-content-secondary text-sm mt-3 font-light">Finance Platform</p>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 w-full">
                      {CONTENT.stats.map((stat, i) => (
                        <div key={stat.label} className="text-center p-3 rounded-card bg-surface-overlay/50 border border-surface-border">
                          <div className={`font-heading font-black text-xl ${stat.accent ? 'text-brand-400' : 'text-content-primary'}`}>
                            {stat.value}
                          </div>
                          <div className="text-content-muted text-xs mt-1 leading-tight">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating accent elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full border border-brand-500/30 bg-brand-500/5 backdrop-blur-sm flex items-center justify-center animate-float">
                <span className="text-3xl">⚡</span>
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full border border-accent/30 bg-accent/5 backdrop-blur-sm flex items-center justify-center animate-float [animation-delay:2s]">
                <span className="text-xl">🧠</span>
              </div>
            </div>
          </AnimateIn>

          {/* Content */}
          <AnimateIn direction="right">
            <p className="text-sm font-medium tracking-widest uppercase text-brand-500 mb-3">
              {CONTENT.label}
            </p>
            <h2 className="font-heading font-black text-display-lg text-content-primary mb-3">
              {CONTENT.heading}
            </h2>
            <p className="text-lg font-light text-brand-400 mb-6 italic">
              {CONTENT.subheading}
            </p>
            
            {CONTENT.paragraphs.map((p, i) => (
              <p key={i} className="text-content-secondary leading-relaxed mb-4">
                {p}
              </p>
            ))}

            <ul className="mt-8 space-y-4 mb-10">
              {CONTENT.values.map((v) => (
                <li key={v.text} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center shrink-0">
                    <span className="text-lg">{v.icon}</span>
                  </div>
                  <p className="text-content-primary leading-relaxed pt-1.5">{v.text}</p>
                </li>
              ))}
            </ul>

            <div className="relative inline-flex">
              <div className="absolute inset-0 bg-brand-500/40 blur-xl rounded-pill scale-110" />
              <a
                href={CONTENT.cta.href}
                className="relative inline-flex items-center gap-2 px-8 py-4 font-body font-semibold bg-brand-500 text-content-inverse rounded-pill hover:bg-brand-700 transition-all duration-300 ease-expo-out"
              >
                {CONTENT.cta.label}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  )
}
export default function AboutSection() {
  return <About />
}
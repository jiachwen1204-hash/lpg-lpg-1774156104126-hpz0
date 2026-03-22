import AnimateIn from '@/components/ui/AnimateIn'

interface ValueItem {
  icon: React.ReactNode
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
    { icon: 'Automation-first approach that eliminates manual friction', text: 'Automation' },
    { icon: 'Data intelligence powering smarter financial decisions', text: 'Intelligence' },
    { icon: 'User-centric design built around real needs', text: 'Design' },
    { icon: 'Enterprise-grade security for complete peace of mind', text: 'Security' },
  ] satisfies ValueItem[],
  stats: [
    { value: '99.9%', label: 'Platform Uptime', accent: true },
    { value: '50ms', label: 'Avg. Transaction Speed' },
    { value: '24/7', label: 'Automated Processing' },
  ] satisfies StatItem[],
  cta: { label: 'Get Started', href: '#contact' },
}

const ValueIcon = ({ label }: { label: string }) => {
  const icons: Record<string, React.ReactNode> = {
    Automation: (
      <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    Intelligence: (
      <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
    Design: (
      <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zM12 2.25V4.5m5.834.166l-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243l-1.59-1.59" />
      </svg>
    ),
    Security: (
      <svg className="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  }
  return icons[label] || null
}

export default function About() {
  return (
    <section id="about" className="relative py-section overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-[#0f0f13]" />
      
      {/* Dot grid pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)',
        }}
      />
      
      {/* Noise texture */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px 256px',
        }} 
      />
      
      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 left-0 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-brand-500/12 blur-[180px] pointer-events-none animate-float" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-violet-600/10 blur-[150px] pointer-events-none animate-float [animation-delay:3s]" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <AnimateIn direction="left" className="relative">
            <div className="relative">
              {/* Main card */}
              <div className="relative aspect-square max-w-lg mx-auto lg:mx-0">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-500/20 via-brand-600/10 to-violet-600/20" />
                <div className="absolute inset-4 rounded-xl border border-white/[0.08] bg-[#17171f] overflow-hidden">
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 via-transparent to-transparent" />
                  
                  {/* Top accent line */}
                  <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />
                  
                  {/* Stats grid */}
                  <div className="relative h-full flex flex-col items-center justify-center p-8">
                    <div className="text-center mb-8">
                      <span className="font-heading font-bold text-[clamp(2.5rem,6vw,4rem)] leading-none bg-clip-text text-transparent bg-gradient-to-r from-brand-400 via-brand-500 to-violet-400 tracking-tight">
                        Shortcut
                      </span>
                      <p className="text-content-secondary text-sm mt-3 font-light tracking-wide">Finance Platform</p>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-3 w-full">
                      {CONTENT.stats.map((stat) => (
                        <div 
                          key={stat.label} 
                          className="text-center p-3 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:border-brand-500/30 hover:bg-white/[0.05] transition-all duration-300"
                        >
                          <div className={`font-heading font-bold text-lg ${stat.accent ? 'text-brand-400' : 'text-content-primary'}`}>
                            {stat.value}
                          </div>
                          <div className="text-content-muted text-[10px] mt-1 leading-tight">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating accent elements */}
              <div className="absolute -top-3 -right-3 w-14 h-14 rounded-xl border border-brand-500/30 bg-brand-500/10 backdrop-blur-sm flex items-center justify-center animate-float">
                <svg className="w-6 h-6 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              </div>
              <div className="absolute -bottom-3 -left-3 w-12 h-12 rounded-xl border border-violet-500/30 bg-violet-500/10 backdrop-blur-sm flex items-center justify-center animate-float [animation-delay:2s]">
                <svg className="w-5 h-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
                </svg>
              </div>
            </div>
          </AnimateIn>

          {/* Content */}
          <AnimateIn direction="right">
            <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.15em] uppercase text-brand-400 mb-4">
              <span className="w-5 h-px bg-brand-500" />
              {CONTENT.label}
            </span>
            <h1 className="font-heading font-bold text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.1] tracking-tight text-content-primary mb-4">
              {CONTENT.heading}
            </h1>
            <p className="text-lg font-light text-brand-400/90 mb-6 leading-relaxed">
              {CONTENT.subheading}
            </p>
            
            {CONTENT.paragraphs.map((p, i) => (
              <p key={i} className="text-content-secondary leading-relaxed mb-4 max-w-xl">
                {p}
              </p>
            ))}

            <ul className="mt-8 space-y-3 mb-10">
              {CONTENT.values.map((v) => (
                <li key={v.text} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center shrink-0 group-hover:bg-brand-500/20 group-hover:border-brand-500/40 transition-all duration-300">
                    <ValueIcon label={v.text} />
                  </div>
                  <span className="text-content-primary leading-relaxed">{v.icon}</span>
                </li>
              ))}
            </ul>

            <div className="relative inline-flex">
              <div className="absolute inset-0 bg-brand-500/40 blur-xl rounded-lg scale-110" />
              <a
                href={CONTENT.cta.href}
                className="relative inline-flex items-center gap-2 px-8 py-4 font-semibold bg-brand-500 text-content-inverse rounded-md hover:bg-brand-600 transition-all duration-300"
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
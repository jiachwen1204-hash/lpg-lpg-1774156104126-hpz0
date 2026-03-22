import AnimateIn from '@/components/ui/AnimateIn'
import { cn } from '@/lib/utils'

const CONTENT = {
  badge: 'Trusted by Industry Leaders',
  clients: [
    'PayFlow Technologies',
    'FinanceHub',
    'TechCapital Partners',
    'QuickLend Systems',
    'BankStream Global',
    'CreditWise Analytics',
  ],
  stats: [
    { value: '2.4M+', label: 'Transactions Processed' },
    { value: '850+', label: 'Enterprise Clients' },
    { value: '94%', label: 'Faster Processing' },
    { value: '$12B+', label: 'Payment Volume' },
  ],
  testimonials: [
    {
      quote: 'Shortcut transformed our payment infrastructure. We reduced transaction processing time by 94% and eliminated significant operational friction across our entire lending workflow.',
      author: 'Marcus Chen',
      role: 'CTO, PayFlow Technologies',
      company: 'PayFlow Technologies',
    },
    {
      quote: 'The automation capabilities are exceptional. What used to take our finance team three days now happens in hours. Shortcut is the backbone of our digital banking operations.',
      author: 'Sarah Mitchell',
      role: 'VP of Operations, TechCapital Partners',
      company: 'TechCapital Partners',
    },
    {
      quote: 'Finally, a financial platform that actually understands the friction points in our industry. The data intelligence features have given us insights we never had before.',
      author: 'James Rodriguez',
      role: 'Director of Digital Strategy, QuickLend Systems',
      company: 'QuickLend Systems',
    },
  ],
}

function StatNumber({ value, label }: { value: string; label: string }) {
  return (
    <div className="relative text-center group">
      <div className="font-heading font-black text-[clamp(2rem,4vw,3rem)] leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-brand-400 to-brand-300 mb-2 group-hover:scale-105 transition-transform duration-300">
        {value}
      </div>
      <div className="text-xs sm:text-sm text-content-muted mt-1 font-light">
        {label}
      </div>
    </div>
  )
}

export default function SocialProof() {
  return (
    <section className="py-section bg-[#0a0a0f] overflow-hidden relative">
      {/* Ambient glow zone */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-brand-500/[0.05] blur-[200px]" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-brand-600/[0.03] blur-[150px]" />
      </div>

      {/* Dot grid texture */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black, transparent)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimateIn className="text-center mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
            {CONTENT.badge}
          </span>
          <h2 className="font-heading font-bold text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.1] tracking-tight text-content-primary mb-4">
            Powering the Future of{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 via-violet-400 to-brand-400 bg-[length:200%_auto] animate-shimmer">
              Finance
            </span>
          </h2>
        </AnimateIn>

        <AnimateIn delay={100}>
          <div className="relative mb-16 md:mb-24 overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-24 md:w-32 bg-gradient-to-r from-[#0a0a0f] to-transparent z-20 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-24 md:w-32 bg-gradient-to-l from-[#0a0a0f] to-transparent z-20 pointer-events-none" />
            <div className="flex gap-6 md:gap-8 animate-marquee w-max">
              {[...CONTENT.clients, ...CONTENT.clients].map((name, i) => (
                <div
                  key={i}
                  className="whitespace-nowrap px-6 md:px-8 py-3 md:py-4 rounded-xl border border-surface-border bg-surface-raised/60 text-content-secondary font-medium text-sm hover:border-brand-500/30 hover:text-brand-400 hover:bg-surface-raised transition-all duration-300 cursor-default"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        </AnimateIn>

        <AnimateIn delay={200}>
          <div className="relative mb-16 md:mb-24">
            {/* Decorative background number */}
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-heading font-black text-[12rem] md:text-[16rem] text-brand-500/[0.02] leading-none select-none pointer-events-none -z-10">
              12B+
            </span>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 p-6 md:p-10 rounded-2xl border border-surface-border/50 bg-[#0f0f16]/60 backdrop-blur-sm">
              {CONTENT.stats.map((stat, i) => (
                <div key={stat.label} className="relative">
                  {i > 0 && (
                    <div className="hidden md:block absolute inset-y-0 -left-4 border-l border-surface-border/50" />
                  )}
                  <StatNumber value={stat.value} label={stat.label} />
                </div>
              ))}
            </div>
          </div>
        </AnimateIn>

        <AnimateIn delay={300}>
          <div className="text-center mb-10">
            <h3 className="font-heading font-bold text-[clamp(1.5rem,3vw,2rem)] leading-tight text-content-primary">
              What Our Partners Say
            </h3>
          </div>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CONTENT.testimonials.map((t, i) => (
            <AnimateIn key={i} delay={400 + i * 100}>
              <div className="group relative h-full p-6 md:p-8 rounded-2xl border border-white/[0.06] bg-[#111118]/50 hover:bg-[#16161f]/70 hover:border-brand-500/30 hover:shadow-[0_0_60px_-15px_rgba(99,102,241,0.15)] transition-all duration-500">
                {/* Top accent line */}
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/20 to-transparent group-hover:via-brand-500/50 transition-all duration-500" />
                
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-brand-500/0 group-hover:bg-brand-500/[0.02] transition-colors duration-500" />
                
                <div className="relative">
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, idx) => (
                      <svg
                        key={idx}
                        className="w-4 h-4 text-brand-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-content-secondary/90 leading-relaxed mb-6 text-sm md:text-base font-light">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-500/25 to-brand-600/15 border border-brand-500/25 flex items-center justify-center shadow-[0_0_20px_-5px_rgba(99,102,241,0.3)]">
                      <span className="text-brand-400 font-heading font-bold text-sm">
                        {t.author.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-content-primary text-sm">
                        {t.author}
                      </div>
                      <div className="text-xs text-content-muted">
                        {t.role}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
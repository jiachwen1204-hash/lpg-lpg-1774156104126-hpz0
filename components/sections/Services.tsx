import AnimateIn from '@/components/ui/AnimateIn'
import { cn } from '@/lib/utils'
import { Wallet, TrendingUp, ShieldCheck, CreditCard, BarChart3, Globe } from 'lucide-react'

interface ServiceItem {
  icon: React.ElementType
  title: string
  desc: string
  featured?: boolean
}

const services: ServiceItem[] = [
  {
    icon: CreditCard,
    title: 'Digital Payments',
    desc: 'Process transactions in seconds with our automated payment infrastructure. Reduce friction, eliminate manual errors, and give your customers a seamless payment experience.',
    featured: true,
  },
  {
    icon: TrendingUp,
    title: 'Smart Lending',
    desc: 'Leverage data intelligence to make faster lending decisions. Our automated underwriting system accelerates access to capital while maintaining compliance.',
  },
  {
    icon: BarChart3,
    title: 'Financial Intelligence',
    desc: 'Centralize operations with intelligent dashboards. Real-time insights and automation help you manage cash flow and unlock operational efficiency.',
  },
  {
    icon: ShieldCheck,
    title: 'Automated Compliance',
    desc: 'Stay ahead of regulatory requirements with built-in automation. Reduce manual overhead and ensure your financial processes meet industry standards.',
  },
  {
    icon: Globe,
    title: 'Seamless Integration',
    desc: 'Connect with existing systems through our API-first architecture. Unlock faster access to financial services without disrupting your current workflow.',
    featured: true,
  },
  {
    icon: Wallet,
    title: 'Unified Treasury',
    desc: 'Manage all your financial assets in one platform. Streamline finance operations and gain complete visibility into your cash positions.',
  },
]

const CONTENT = {
  badge: 'What We Do',
  heading: 'Services That Drive',
  headingAccent: 'Finance Forward',
  subtext: 'Combining automation, data intelligence, and user-centric design to unlock faster access to financial services.',
}

export default function Services() {
  return (
    <section id="services" className="relative py-section bg-[#0a0a0f] overflow-hidden">
      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 -left-[10%] w-[600px] h-[600px] rounded-full bg-brand-500/[0.08] blur-[180px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-[10%] w-[500px] h-[500px] rounded-full bg-violet-500/[0.06] blur-[150px] pointer-events-none" />
      
      {/* Dot grid pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.25]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)',
        }}
      />
      
      {/* Noise texture */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px 256px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimateIn delay={0}>
          <div className="max-w-3xl mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
              {CONTENT.badge}
            </span>
            <h2 className="font-heading font-bold text-[clamp(2.75rem,5.5vw,4rem)] leading-[1.05] tracking-tight text-content-primary mb-4">
              {CONTENT.heading}
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 via-violet-400 to-brand-400 bg-[length:200%_auto] animate-shimmer">
                {CONTENT.headingAccent}
              </span>
            </h2>
            <p className="text-xl text-content-secondary leading-relaxed max-w-2xl">
              {CONTENT.subtext}
            </p>
          </div>
        </AnimateIn>

        {/* Bento grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {services.map((svc, i) => {
            // Bento sizing: featured items span 7 cols, others span 5 cols
            const isLarge = svc.featured
            const colSpan = isLarge ? 'lg:col-span-7' : 'lg:col-span-5'
            const rowSpan = isLarge ? 'lg:row-span-1' : ''
            
            return (
              <div key={svc.title} className={cn(colSpan, rowSpan)}>
                <AnimateIn delay={i * 80} direction="up">
                  <div className={cn(
                    "group relative h-full p-8 rounded-card border border-white/[0.06] bg-white/[0.02]",
                    "hover:border-brand-500/40 transition-all duration-500 ease-out overflow-hidden",
                    "cursor-pointer"
                  )}>
                    {/* Top accent line */}
                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/0 to-transparent group-hover:via-brand-500/50 transition-all duration-500" />
                    
                    {/* Hover glow */}
                    <div className="absolute inset-0 bg-brand-500/0 group-hover:bg-brand-500/[0.03] transition-colors duration-500" />
                    
                    {/* Large background number */}
                    <span className="absolute -top-4 -right-2 font-heading font-black text-[6rem] text-brand-500/[0.04] leading-none select-none pointer-events-none group-hover:text-brand-500/[0.07] transition-colors duration-500">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    
                    <div className="relative">
                      <div className={cn(
                        "rounded-card bg-brand-500/10 flex items-center justify-center mb-6",
                        "group-hover:bg-brand-500/20 group-hover:scale-110 transition-all duration-300",
                        isLarge ? "w-16 h-16" : "w-14 h-14"
                      )}>
                        <svc.icon className={cn(isLarge ? "w-8 h-8" : "w-7 h-7", "text-brand-400")} />
                      </div>
                      <h3 className="font-heading font-bold text-2xl text-content-primary mb-3 group-hover:text-white transition-colors duration-300">
                        {svc.title}
                      </h3>
                      <p className="text-content-secondary/80 leading-relaxed group-hover:text-content-secondary transition-colors duration-300">
                        {svc.desc}
                      </p>
                      
                      {/* Arrow indicator on hover */}
                      <div className="mt-6 flex items-center gap-2 text-brand-400 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1">
                        <span className="text-sm font-medium">Learn more</span>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </AnimateIn>
              </div>
            )
          })}
        </div>
        
        {/* Bottom gradient line */}
        <div className="mt-16 h-px w-full bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />
      </div>
    </section>
  )
}
import AnimateIn from '@/components/ui/AnimateIn'
import { cn } from '@/lib/utils'
import { Wallet, TrendingUp, ShieldCheck, CreditCard, BarChart3, Globe } from 'lucide-react'

interface ServiceItem {
  icon: React.ElementType
  title: string
  desc: string
}

const services: ServiceItem[] = [
  {
    icon: CreditCard,
    title: 'Digital Payments',
    desc: 'Process transactions in seconds with our automated payment infrastructure. Reduce friction, eliminate manual errors, and give your customers a seamless payment experience.',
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
  },
  {
    icon: Wallet,
    title: 'Unified Treasury',
    desc: 'Manage all your financial assets in one platform. Streamline finance operations and gain complete visibility into your cash positions.',
  },
]

const CONTENT = {
  badge: 'What We Do',
  heading: 'Services That Drive Finance Forward',
  subtext: 'Combining automation, data intelligence, and user-centric design to unlock faster access to financial services.',
}

export default function Services() {
  return (
    <section id="services" className="relative py-section bg-surface overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-brand-500/[0.06] blur-[180px] pointer-events-none" />
      
      {/* Noise texture for depth */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px 256px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <AnimateIn delay={0}>
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-pill bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
              {CONTENT.badge}
            </span>
            <h2 className="font-heading font-black text-[clamp(2.5rem,5vw,3.5rem)] leading-[1.1] tracking-tight text-content-primary mb-4">
              {CONTENT.heading}
            </h2>
            <p className="max-w-2xl mx-auto text-lg text-content-secondary leading-relaxed">
              {CONTENT.subtext}
            </p>
          </div>
        </AnimateIn>

        {/* Gradient line divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-500/30 to-transparent mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <AnimateIn key={svc.title} delay={i * 80} direction="up">
              <div className="group relative h-full p-8 rounded-card-lg border border-surface-border bg-surface-raised hover:border-brand-500/50 transition-all duration-500 ease-expo-out overflow-hidden">
                {/* Top accent line */}
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/0 to-transparent group-hover:via-brand-500/60 transition-all duration-500" />
                
                {/* Hover glow */}
                <div className="absolute inset-0 bg-brand-500/0 group-hover:bg-brand-500/[0.04] transition-colors duration-500 rounded-card-lg" />
                
                <div className="relative">
                  <div className="w-14 h-14 rounded-card bg-brand-500/10 flex items-center justify-center mb-6 group-hover:bg-brand-500/20 group-hover:scale-110 transition-all duration-300">
                    <svc.icon className="w-7 h-7 text-brand-400" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-content-primary mb-3 group-hover:text-white transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-content-secondary leading-relaxed group-hover:text-content-secondary/90 transition-colors">
                    {svc.desc}
                  </p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
'use client'
import { useEffect, useRef, useState } from 'react'
import AnimateIn from '@/components/ui/AnimateIn'
import { cn } from '@/lib/utils'

interface StatItem {
  value: number
  suffix: string
  label: string
  prefix?: string
  decimals?: number
}

const stats: StatItem[] = [
  { value: 2.5, suffix: 'B+', label: 'Transactions Processed', prefix: '$' },
  { value: 50, suffix: 'K+', label: 'Active Users' },
  { value: 99.9, suffix: '%', label: 'Platform Uptime' },
  { value: 200, suffix: '+', label: 'Financial Partners' },
]

function CountUp({ target, suffix, prefix, decimals = 0 }: { target: number; suffix: string; prefix?: string; decimals?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.unobserve(el)
      const duration = 1800
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        const current = eased * target
        setCount(decimals > 0 ? parseFloat(current.toFixed(decimals)) : Math.round(current))
        if (progress < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.3 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, decimals])

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="py-section bg-surface relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-brand-500/[0.06] blur-[180px]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")', backgroundRepeat: 'repeat', backgroundSize: '256px 256px' }} />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <AnimateIn key={stat.label} delay={i * 100} direction="up">
              <div className="relative group">
                <div className="absolute inset-0 bg-brand-500/0 group-hover:bg-brand-500/[0.04] rounded-card-lg transition-all duration-500 blur-xl" />
                <div className="relative p-6 lg:p-8 rounded-card-lg border border-surface-border bg-surface overlay:bg-surface-overlay group-hover:border-brand-500/30 transition-all duration-300">
                  <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="font-heading font-black text-display-md lg:text-display-lg text-content-primary mb-2">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-brand-500">
                      <CountUp target={stat.value} suffix={stat.suffix} prefix={stat.prefix} decimals={stat.decimals} />
                    </span>
                  </div>
                  <div className="text-sm lg:text-base text-content-secondary font-medium">{stat.label}</div>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
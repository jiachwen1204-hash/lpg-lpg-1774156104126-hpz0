import AnimateIn from '@/components/ui/AnimateIn'
import { cn } from '@/lib/utils'

const CONTENT = {
  eyebrow: 'Start Your Journey',
  heading: 'Streamline Finance. Unlock Faster Access.',
  subtext: 'Join the businesses transforming their financial operations with Shortcut Finance. Experience automated payments, intelligent lending, and seamless financial management.',
  cta: { label: 'Get Started', href: '#contact' },
  secondary: { label: 'Learn More', href: '#features' },
}

export default function CTA() {
  return (
    <section className="py-section relative overflow-hidden bg-[#0f0f13]">
      {/* Ambient glow orbs */}
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      >
        <div className="w-[700px] h-[700px] rounded-full bg-brand-500/10 blur-[160px] animate-pulse-glow" />
      </div>

      {/* Secondary accent glow */}
      <div
        aria-hidden
        className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/8 blur-[120px] pointer-events-none"
      />

      {/* Dot grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)',
        }}
      />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px 256px',
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <AnimateIn>
          <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-pill bg-brand-500/10 border border-brand-500/20 text-brand-500 text-sm font-heading font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse" />
            {CONTENT.eyebrow}
          </p>
          <h2 className="font-heading font-black text-display-xl text-content-primary leading-tight mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 via-brand-300 to-brand-400 bg-[length:200%_auto] animate-shimmer">
              {CONTENT.heading.split('.').slice(0, 1).join('.')}
            </span>
            <br />
            <span className="text-content-primary">
              {CONTENT.heading.split('.').slice(1).join('.').trim()}
            </span>
          </h2>
          <p className="text-lg text-content-secondary mb-10 max-w-xl mx-auto leading-relaxed">
            {CONTENT.subtext}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-brand-500/40 blur-2xl rounded-pill scale-110" />
              <a
                href={CONTENT.cta.href}
                className="relative inline-flex items-center gap-2 px-8 py-4 font-heading font-semibold bg-brand-500 text-white rounded-pill hover:bg-brand-600 transition-all ease-expo-out active:scale-[0.97]"
              >
                {CONTENT.cta.label}
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </a>
            </div>
            <a
              href={CONTENT.secondary.href}
              className="group px-8 py-4 font-heading font-medium border border-surface-border text-content-primary rounded-pill hover:border-brand-500 hover:text-brand-500 transition-all ease-expo-out"
            >
              <span className="flex items-center gap-2">
                {CONTENT.secondary.label}
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </span>
            </a>
          </div>
        </AnimateIn>

        {/* Trust indicators */}
        <AnimateIn delay={150}>
          <div className="mt-16 pt-8 border-t border-surface-border">
            <p className="text-sm text-content-muted mb-4">Trusted by forward-thinking businesses</p>
            <div className="flex items-center justify-center gap-8 opacity-50">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-brand-500" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm text-content-secondary">Bank-grade Security</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-brand-500" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm text-content-secondary">SOC 2 Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-brand-500" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm text-content-secondary">24/7 Support</span>
              </div>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  )
}
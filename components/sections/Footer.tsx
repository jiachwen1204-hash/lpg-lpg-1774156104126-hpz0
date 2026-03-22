import Link from 'next/link'
import { Mail, MapPin, ArrowRight } from 'lucide-react'
import AnimateIn from '@/components/ui/AnimateIn'

const BRAND = {
  name:        'Shortcut',
  tagline:     'Streamline finance. Unlock faster access to services.',
  description: 'Shortcut Finance is a technology-driven financial platform focused on streamlining digital payments, lending, and financial management.',
  email:       'jiachwen99@gmail.com',
  address:     '854 TAMPINES STREET 82\n#12-227',
  cta:         'Get Started',
}

const links = [
  { label: 'Services',  href: '#services'  },
  { label: 'About',     href: '#about'     },
  { label: 'Contact',   href: '#contact'   },
]

const legal = [
  { label: 'Privacy Policy',    href: '/privacy' },
  { label: 'Terms of Service',  href: '/terms'   },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-surface border-t border-surface-border">
      {/* Subtle top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />
      
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-500/5 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <AnimateIn>
              <Link
                href="/"
                className="font-heading font-bold text-2xl text-brand-400 hover:text-brand-300 transition-colors duration-300"
              >
                {BRAND.name}
              </Link>
            </AnimateIn>
            <AnimateIn delay={100}>
              <p className="mt-3 text-sm text-content-secondary max-w-sm leading-relaxed">
                {BRAND.description}
              </p>
            </AnimateIn>
            <AnimateIn delay={150}>
              <p className="mt-2 text-sm font-light text-content-primary max-w-sm">
                {BRAND.tagline}
              </p>
            </AnimateIn>
            
            {/* Contact Info */}
            <AnimateIn delay={200}>
              <div className="mt-6 space-y-3">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-2.5 text-sm text-content-secondary hover:text-brand-400 transition-colors duration-300 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-surface-raised border border-surface-border flex items-center justify-center group-hover:border-brand-500/40 transition-colors duration-300">
                    <Mail className="w-4 h-4 text-content-secondary group-hover:text-brand-400 transition-colors duration-300" />
                  </div>
                  {BRAND.email}
                </a>
                <div className="flex items-start gap-2.5 text-sm text-content-secondary">
                  <div className="w-8 h-8 rounded-lg bg-surface-raised border border-surface-border flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="whitespace-pre-line">{BRAND.address}</span>
                </div>
              </div>
            </AnimateIn>
          </div>

          {/* Navigation */}
          <AnimateIn delay={100}>
            <div>
              <h3 className="font-heading font-semibold text-content-primary mb-4 text-sm uppercase tracking-wider">
                Navigation
              </h3>
              <ul className="space-y-3">
                {links.map(l => (
                  <li key={l.href}>
                    <a 
                      href={l.href} 
                      className="inline-flex items-center gap-1.5 text-sm text-content-secondary hover:text-brand-400 transition-colors duration-300 group"
                    >
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-brand-400">→</span>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </AnimateIn>

          {/* CTA & Legal */}
          <AnimateIn delay={200}>
            <div>
              <h3 className="font-heading font-semibold text-content-primary mb-4 text-sm uppercase tracking-wider">
                Legal
              </h3>
              <ul className="space-y-3 mb-8">
                {legal.map(l => (
                  <li key={l.href}>
                    <Link 
                      href={l.href} 
                      className="text-sm text-content-secondary hover:text-brand-400 transition-colors duration-300"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              
              {/* Mini CTA */}
              <div className="relative inline-flex">
                <div className="absolute inset-0 bg-brand-500/30 blur-xl rounded-xl scale-110" />
                <a
                  href="#contact"
                  className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-500 text-content-inverse font-medium text-sm hover:bg-brand-600 transition-colors duration-300"
                >
                  {BRAND.cta}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </AnimateIn>
        </div>

        {/* Divider */}
        <div className="pt-8 border-t border-surface-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-content-secondary">
              © {year} {BRAND.name}. All rights reserved.
            </p>
            <p className="text-xs text-content-muted">
              Technology-driven financial platform
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
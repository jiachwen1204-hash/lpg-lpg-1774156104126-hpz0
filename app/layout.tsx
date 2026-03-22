import type { Metadata } from 'next'
import { Sora, Outfit } from 'next/font/google'
import './globals.css'

const headingFont = Sora({
  subsets: ['latin'],
  weight: ["600","700"],
  variable: '--font-heading',
  display: 'swap',
})

const bodyFont = Outfit({
  subsets: ['latin'],
  weight: ["300","400","500"],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: "Shortcut",
  description: "Shortcut Finance is a technology-driven financial platform focused on streamlining digital payments, lending, and financial management. By combining automa",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{"@context":"https://schema.org","@type":"Organization","name":"Shortcut","description":"Shortcut Finance is a technology-driven financial platform focused on streamlining digital payments, lending, and financial management. By combining automation, data intelligence, and user-centric design, we reduce friction in financial processes and unlock faster access to financial services.","email":"jiachwen99@gmail.com","address":"854 TAMPINES STREET 82\n12-227"}` }} />
      {children}</body>
    </html>
  )
}

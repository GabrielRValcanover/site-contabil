import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Instrument_Serif } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  variable: '--font-jakarta',
  display: 'swap',
});

const instrument = Instrument_Serif({ 
  subsets: ["latin"],
  weight: ["400"],
  variable: '--font-instrument',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nexus Contábil | Excelência em Contabilidade Empresarial',
  description: 'Escritório de contabilidade premium especializado em assessoria empresarial estratégica, abertura de empresas, planejamento tributário e gestão fiscal. Transformamos números em decisões inteligentes.',
  keywords: 'contabilidade empresarial, consultoria tributária, abertura de empresa, planejamento fiscal, contador São Paulo, gestão contábil',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Nexus Contábil | Excelência em Contabilidade Empresarial',
    description: 'Transformamos números em decisões inteligentes para o seu negócio.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1a2e',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${jakarta.variable} ${instrument.variable} font-sans antialiased overflow-x-hidden`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

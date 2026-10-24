import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NOVA Medical Center — World-Class Healthcare',
  description: 'Experience premium, patient-centered healthcare at NOVA Medical Center. Board-certified specialists, cutting-edge technology, and compassionate care.',
  keywords: 'NOVA Medical Center, premium healthcare, specialists, cardiology, neurology, orthopedics',
  openGraph: {
    title: 'NOVA Medical Center',
    description: 'World-class healthcare designed around you.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800;900&family=Noto+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  )
}

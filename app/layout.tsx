import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Sergio Moscoso - Ingeniero en Sistemas y Computación | Full Stack & IA',
  description: 'Portafolio profesional de Sergio Leonardo Moscoso Ramirez. Ingeniero en Sistemas y Computación especializado en desarrollo Full Stack, Inteligencia Artificial y Machine Learning.',
  keywords: ['Ingeniero en Sistemas', 'Full Stack Developer', 'Machine Learning', 'IA', 'React', 'Python', 'Colombia'],
  authors: [{ name: 'Sergio Leonardo Moscoso Ramirez' }],
  creator: 'Sergio Leonardo Moscoso',
  icons: {
    icon: '/SM.ico',
    shortcut: '/SM.png',
    apple: '/SM.png',
  },
  openGraph: {
    title: 'Sergio Moscoso - Ingeniero en Sistemas y Computación | Full Stack & IA',
    description: 'Portafolio profesional con proyectos destacados en desarrollo Full Stack e Inteligencia Artificial',
    type: 'website',
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

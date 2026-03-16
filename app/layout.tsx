import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ahamed Athil Khan | ML Engineer & Full-Stack Developer',
  description: 'Machine Learning Engineer and Full-Stack Developer building production-grade AI systems. Specializing in TensorFlow, PyTorch, React, and scalable ML deployments.',
  keywords: ['Machine Learning', 'Full-Stack Developer', 'AI Engineer', 'TensorFlow', 'PyTorch', 'React', 'Portfolio'],
  authors: [{ name: 'Ahamed Athil Khan' }],
  openGraph: {
    title: 'Ahamed Athil Khan | ML Engineer & Full-Stack Developer',
    description: 'Building Production-Grade AI Systems',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}

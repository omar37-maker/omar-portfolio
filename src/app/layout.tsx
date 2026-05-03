import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Omar Mohamed — Full-Stack Developer',
  description: 'Front-End & Full-Stack Developer based in Cairo, Egypt. Specializing in Next.js, TypeScript, React, and Node.js.',
  keywords: ['Omar Mohamed', 'Full-Stack Developer', 'Next.js', 'React', 'TypeScript', 'Cairo', 'Egypt'],
  openGraph: {
    title: 'Omar Mohamed — Full-Stack Developer',
    description: 'Building scalable web applications with Next.js & TypeScript',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  )
}

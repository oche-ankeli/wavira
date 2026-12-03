import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Wavira — AI engineering, research, and real-world products.',
  description: 'Wavira researches, engineers, evaluates, and builds intelligent systems and proprietary AI technology for real-world problems.',
  icons: {
    icon: '/assets/brand/wavira-app-icon-dark.png',
    apple: '/assets/brand/wavira-app-icon-white.png'
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}

import type { Metadata, Viewport } from 'next'
import './globals.css'
import BottomNav from '@/components/layout/BottomNav'

export const metadata: Metadata = {
  title: 'POTMASTER // NEON OPS',
  description: '친구들과 미션을 완수하고 벌칙을 피하세요.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'POTMASTER',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0B0E14',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <main className="min-h-dvh safe-bottom">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  )
}
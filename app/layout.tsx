import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Conglomerate Bank — Private banking, considered differently',
  description: 'A private bank for the ambitions worth protecting.',
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

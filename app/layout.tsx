import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ChillFlix - Unlimited Movies & Shows',
  description: 'Discover trending movies, binge-worthy TV series, and cinematic experiences from around the world.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}

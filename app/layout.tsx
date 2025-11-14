import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Web Developer Portfolio',
  description: 'Professional web developer portfolio showcasing projects and skills',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

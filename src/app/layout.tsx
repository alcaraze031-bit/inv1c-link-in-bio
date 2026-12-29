import type { Metadata } from 'next'
import { Orbitron, Rajdhani } from 'next/font/google'
import './globals.css'

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
})

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'Inv1c | Links',
  description: 'Redefining what’s possible in Minecraft. More than plugins. A new way to play.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${orbitron.variable} ${rajdhani.variable}`}>
      <body className="font-sans antialiased bg-[#050304] text-white">
        {children}
      </body>
    </html>
  )
}

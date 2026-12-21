import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'The Tipple Co.™ - Exceptional by Intention | Event Bars Isle of Man',
  description: 'The Tipple Co.™ are event specialists bringing bespoke pop-up bars, beautifully converted mobile bars, bar conversions and venue concepts to weddings, private parties, and corporate events across the Isle of Man.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}

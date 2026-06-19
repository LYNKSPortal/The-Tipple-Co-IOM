import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import BarSubNav from '@/components/BarSubNav'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'The Tipple Co™ - Mobile Bar Hire Isle of Man | Wedding & Event Bars',
  description: 'The Tipple Co™ brings beautifully converted mobile bars, professional drinks service, and unforgettable event experiences to weddings, private parties, and corporate events across the Isle of Man.',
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
        <BarSubNav />
        {children}
        <Footer />
      </body>
    </html>
  )
}

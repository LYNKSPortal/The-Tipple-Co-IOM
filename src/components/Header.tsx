'use client'

import { useState } from 'react'
import Link from 'next/link'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Events', href: '/events' },
    { name: 'Pop Up Bars', href: '/pop-up-bars' },
    { name: 'Bar Conversions', href: '/bar-conversions' },
    { name: 'Venues', href: '/venues' },
    { name: 'Products', href: '/products' },
    { name: 'FAQs', href: '/faqs' },
    { name: 'Contact Us', href: '/contact' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-soft-cream/95 backdrop-blur-sm border-b border-champagne">
      <div className="container-padding">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <img
              src="/images/logo-written-dark.png"
              alt="The Tipple Co.™"
              className="h-14 md:h-16 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`${
                  item.name === 'Contact Us' 
                    ? 'btn-primary' 
                    : 'text-primary-brown hover:text-gold transition-colors duration-300 font-medium'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          
          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-md text-primary-brown hover:text-gold transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-champagne py-4">
            <nav className="flex flex-col space-y-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-primary-brown hover:text-gold transition-colors duration-300 text-sm font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-3 pt-4 border-t border-champagne">
                <Link
                  href="/contact"
                  className="btn-outline text-sm text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Check Availability
                </Link>
                <Link
                  href="/contact"
                  className="btn-primary text-sm text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Enquire Now
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header

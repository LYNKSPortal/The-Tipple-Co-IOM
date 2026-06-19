import Link from 'next/link'

const Footer = () => {
  const navigation = [
    { name: 'Homepage', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Our Bars', href: '/our-bars' },
    { name: 'The Tipple Tap™', href: '/the-tipple-tap' },
    { name: 'The Tipple Truck™', href: '/the-tipple-truck' },
    { name: 'The Tipple Tin™', href: '/the-tipple-tin' },
    { name: 'Our Packages', href: '/packages' },
    { name: 'FAQs', href: '/faqs' },
    { name: 'Terms & Conditions', href: '/terms' },
    { name: 'Contact Us', href: '/contact' },
  ]

  return (
    <footer className="bg-primary-brown text-soft-cream">
      <div className="container-padding">
        <div className="py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Logo and Description */}
            <div className="lg:col-span-1">
              <Link href="/" className="flex items-center mb-4">
                <img 
                  src="/logo.png" 
                  alt="The Tipple Co™ Logo" 
                  className="w-[300px] h-auto object-contain"
                />
              </Link>
              <p className="text-champagne leading-relaxed text-base md:text-[17px] lg:text-[18px]">
                Mobile bars, memorable moments. Beautifully converted mobile bars for weddings, 
                private parties, and corporate events across the Isle of Man.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="font-serif text-lg font-semibold mb-4 text-soft-cream">
                Navigation
              </h3>
              <ul className="space-y-2">
                {navigation.map((item) => (
                  <li key={item.name}>
                    {item.name === 'Contact Us' ? (
                      <Link
                        href={item.href}
                        className="btn-secondary px-4 py-2 text-sm inline-block"
                      >
                        {item.name}
                      </Link>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-champagne hover:text-gold transition-colors duration-300 text-base md:text-[17px] lg:text-[18px]"
                      >
                        {item.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-serif text-lg font-semibold mb-4 text-soft-cream">
                Contact
              </h3>
              <div className="space-y-2 text-champagne text-base md:text-[17px] lg:text-[18px]">
                <p>Isle of Man</p>
                <p>
                  <a href="tel:+441624000000" className="hover:text-gold transition-colors">
                    +44 1624 000000
                  </a>
                </p>
                <p>
                  <a href="mailto:hello@thetippleco.im" className="hover:text-gold transition-colors">
                    hello@thetippleco.im
                  </a>
                </p>
              </div>
            </div>

            {/* Contact Links */}
            <div>
              <h3 className="font-serif text-lg font-semibold mb-4 text-soft-cream">
                Quick Contact
              </h3>
              <div className="flex space-x-4">
                <a
                  href="mailto:hello@thetippleco.im"
                  className="w-10 h-10 bg-champagne rounded-full flex items-center justify-center hover:bg-gold transition-colors duration-300"
                  aria-label="Email"
                >
                  <svg className="w-5 h-5 text-primary-brown" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </a>
                <a
                  href="tel:+441624000000"
                  className="w-10 h-10 bg-champagne rounded-full flex items-center justify-center hover:bg-gold transition-colors duration-300"
                  aria-label="Phone"
                >
                  <svg className="w-5 h-5 text-primary-brown" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-champagne mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-champagne text-base md:text-[17px] lg:text-[18px]">
              <p>&copy; 2024 The Tipple Co™. All rights reserved.</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <Link href="/terms" className="hover:text-gold transition-colors">
                  Terms & Conditions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

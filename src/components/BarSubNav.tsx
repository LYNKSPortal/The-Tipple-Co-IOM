import Link from 'next/link'

const BarSubNav = () => {
  return (
    <div className="bg-[#3a2416] border-b border-champagne/20">
      <div className="container-padding">
        <nav className="flex items-center justify-center py-4 px-4">
          <div className="flex items-center justify-between w-full max-w-2xl">
            <Link
              href="/the-tipple-tap"
              className="text-soft-cream hover:text-gold transition-colors duration-300 font-medium text-base md:text-[17px] lg:text-[18px]"
            >
              The Tipple Tap™
            </Link>
            <Link
              href="/the-tipple-truck"
              className="text-soft-cream hover:text-gold transition-colors duration-300 font-medium text-base md:text-[17px] lg:text-[18px]"
            >
              The Tipple Truck™
            </Link>
            <Link
              href="/the-tipple-tin"
              className="text-soft-cream hover:text-gold transition-colors duration-300 font-medium text-base md:text-[17px] lg:text-[18px]"
            >
              The Tipple Tin™
            </Link>
          </div>
        </nav>
      </div>
    </div>
  )
}

export default BarSubNav
